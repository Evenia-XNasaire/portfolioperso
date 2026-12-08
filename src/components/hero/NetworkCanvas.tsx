import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface NetworkCanvasProps {
    isDark: boolean;
}

interface Node3D {
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
    radius: number;
    hub: boolean;
}

interface PulsePacket {
    from: number;
    to: number;
    progress: number;
    speed: number;
}

export function NetworkCanvas({ isDark }: NetworkCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reducedMotion = useReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let animationFrameId = 0;
        let isVisible = true;

        const isMobile = window.innerWidth < 768;
        const nodeCount = isMobile ? 26 : 48;
        const spread = isMobile ? 220 : 340;
        const connectionDist = isMobile ? 135 : 165;

        const nodes: Node3D[] = Array.from({ length: nodeCount }, (_, idx) => {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = spread * (0.45 + 0.55 * Math.cbrt(Math.random()));
            return {
                x: r * Math.sin(phi) * Math.cos(theta),
                y: r * Math.sin(phi) * Math.sin(theta) * 0.72,
                z: r * Math.cos(phi),
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.22,
                vz: (Math.random() - 0.5) * 0.22,
                radius: idx < 6 ? 3.2 : 1.7 + Math.random() * 1.1,
                hub: idx < 6,
            };
        });

        const packets: PulsePacket[] = Array.from({ length: isMobile ? 5 : 10 }, () => ({
            from: Math.floor(Math.random() * nodeCount),
            to: Math.floor(Math.random() * nodeCount),
            progress: Math.random(),
            speed: 0.008 + Math.random() * 0.01,
        }));

        const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
        let angleY = 0;
        let angleX = 0.14;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resize();

        const handlePointerMove = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;
            const rect = canvas.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
            const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
            pointer.targetX = nx * 0.35;
            pointer.targetY = ny * 0.22;
        };

        const project = (node: Node3D, rotY: number, rotX: number) => {
            const cosY = Math.cos(rotY);
            const sinY = Math.sin(rotY);
            const cosX = Math.cos(rotX);
            const sinX = Math.sin(rotX);

            const x1 = node.x * cosY - node.z * sinY;
            const z1 = node.z * cosY + node.x * sinY;

            const y2 = node.y * cosX - z1 * sinX;
            const z2 = z1 * cosX + node.y * sinX;

            const focal = 620;
            const depth = focal / Math.max(140, focal + z2 + 200);
            const centerX = isMobile ? width * 0.5 : width * 0.63;
            const centerY = height * 0.48;

            return {
                sx: centerX + x1 * depth,
                sy: centerY + y2 * depth,
                scale: depth,
                z: z2,
            };
        };

        const drawFrame = () => {
            if (!width || !height) return;
            ctx.clearRect(0, 0, width, height);

            const nodeRgb = isDark ? '56, 189, 248' : '37, 99, 235';
            const hubRgb = isDark ? '96, 165, 250' : '29, 78, 216';
            const edgeRgb = isDark ? '59, 130, 246' : '37, 99, 235';
            const pulseRgb = isDark ? '125, 211, 252' : '14, 165, 233';

            pointer.x += (pointer.targetX - pointer.x) * 0.04;
            pointer.y += (pointer.targetY - pointer.y) * 0.04;

            if (!reducedMotion) {
                angleY += 0.0018;
                for (const node of nodes) {
                    node.x += node.vx;
                    node.y += node.vy;
                    node.z += node.vz;

                    if (Math.abs(node.x) > spread) node.vx *= -1;
                    if (Math.abs(node.y) > spread * 0.72) node.vy *= -1;
                    if (Math.abs(node.z) > spread) node.vz *= -1;
                }
            }

            const rotY = angleY + pointer.x;
            const rotX = angleX + pointer.y;

            const projected = nodes.map((n) => project(n, rotY, rotX));

            // Draw subtle rotating wireframe polyhedron accent
            ctx.save();
            ctx.strokeStyle = isDark
                ? 'rgba(56, 189, 248, 0.08)'
                : 'rgba(37, 99, 235, 0.08)';
            ctx.lineWidth = 1;
            const cx = isMobile ? width * 0.5 : width * 0.63;
            const cy = height * 0.48;
            const ringR = isMobile ? 120 : 195;
            ctx.beginPath();
            ctx.ellipse(cx, cy, ringR, ringR * 0.46, rotY * 0.35, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(cx, cy, ringR * 0.72, ringR * 0.72, -rotY * 0.2, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();

            // Edges between nearby 3D nodes
            const activePairs: Array<[number, number]> = [];
            ctx.lineWidth = 1;
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const dz = nodes[i].z - nodes[j].z;
                    const dist = Math.hypot(dx, dy, dz);
                    if (dist < connectionDist) {
                        const alpha =
                            (1 - dist / connectionDist) * (isDark ? 0.32 : 0.2);
                        ctx.strokeStyle = `rgba(${edgeRgb}, ${alpha.toFixed(3)})`;
                        ctx.beginPath();
                        ctx.moveTo(projected[i].sx, projected[i].sy);
                        ctx.lineTo(projected[j].sx, projected[j].sy);
                        ctx.stroke();
                        if (activePairs.length < 40) {
                            activePairs.push([i, j]);
                        }
                    }
                }
            }

            // Traveling data packets along active edges
            if (!reducedMotion && activePairs.length > 0) {
                for (const packet of packets) {
                    packet.progress += packet.speed;
                    if (packet.progress >= 1) {
                        const pair =
                            activePairs[Math.floor(Math.random() * activePairs.length)];
                        packet.from = pair[0];
                        packet.to = pair[1];
                        packet.progress = 0;
                    }
                    const p1 = projected[packet.from];
                    const p2 = projected[packet.to];
                    if (p1 && p2) {
                        const px = p1.sx + (p2.sx - p1.sx) * packet.progress;
                        const py = p1.sy + (p2.sy - p1.sy) * packet.progress;
                        ctx.fillStyle = `rgba(${pulseRgb}, 0.9)`;
                        ctx.beginPath();
                        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
            }

            // Depth-sorted nodes
            const order = projected
                .map((p, idx) => ({ p, node: nodes[idx] }))
                .sort((a, b) => b.p.z - a.p.z);

            for (const { p, node } of order) {
                const r = node.radius * p.scale;
                const opacity = Math.min(0.95, Math.max(0.25, p.scale * 0.85));

                if (node.hub) {
                    const grad = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 4.5);
                    grad.addColorStop(0, `rgba(${hubRgb}, ${(opacity * 0.45).toFixed(2)})`);
                    grad.addColorStop(1, `rgba(${hubRgb}, 0)`);
                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(p.sx, p.sy, r * 4.5, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.fillStyle = `rgba(${node.hub ? hubRgb : nodeRgb}, ${opacity.toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(p.sx, p.sy, Math.max(1.2, r), 0, Math.PI * 2);
                ctx.fill();
            }
        };

        const tick = () => {
            if (!isVisible || document.hidden) {
                animationFrameId = 0;
                return;
            }
            drawFrame();
            animationFrameId = requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (reducedMotion) {
                drawFrame();
                return;
            }
            if (!animationFrameId && isVisible && !document.hidden) {
                animationFrameId = requestAnimationFrame(tick);
            }
        };

        const stopLoop = () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
                animationFrameId = 0;
            }
        };

        const observer = new IntersectionObserver(
            (entries) => {
                isVisible = entries[0]?.isIntersecting ?? true;
                if (isVisible) startLoop();
                else stopLoop();
            },
            { threshold: 0.05 }
        );
        observer.observe(canvas);

        const handleVisibilityChange = () => {
            if (document.hidden) stopLoop();
            else startLoop();
        };

        const resizeObserver = new ResizeObserver(() => {
            resize();
            if (reducedMotion) drawFrame();
        });
        resizeObserver.observe(canvas);

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.addEventListener('visibilitychange', handleVisibilityChange);

        startLoop();

        return () => {
            stopLoop();
            observer.disconnect();
            resizeObserver.disconnect();
            window.removeEventListener('pointermove', handlePointerMove);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, [isDark, reducedMotion]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
        />
    );
}

