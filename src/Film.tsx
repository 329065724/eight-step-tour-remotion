import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {CAM, COLORS, HEIGHT, NODES, WIDTH} from './theme';

const smooth = (u: number) => u * u * (3 - 2 * u);

const sampleCam = (t: number) => {
  if (t <= CAM[0][0]) return {cx: CAM[0][1], cy: CAM[0][2], sc: CAM[0][3]};
  const last = CAM[CAM.length - 1];
  if (t >= last[0]) return {cx: last[1], cy: last[2], sc: last[3]};
  let i = 0;
  while (i < CAM.length - 2 && t > CAM[i + 1][0]) i += 1;
  const a = CAM[i];
  const b = CAM[i + 1];
  const u = smooth((t - a[0]) / (b[0] - a[0]));
  return {
    cx: a[1] + (b[1] - a[1]) * u,
    cy: a[2] + (b[2] - a[2]) * u,
    sc: a[3] + (b[3] - a[3]) * u,
  };
};

// 连线：相邻节点之间的三次贝塞尔（世界坐标）
const linkPath = (i: number) => {
  const a = NODES[i];
  const b = NODES[i + 1];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const c1x = a.x + dx * 0.30 - dy * 0.34;
  const c1y = a.y + dy * 0.30;
  const c2x = b.x - dx * 0.30 + dy * 0.34;
  const c2y = b.y - dy * 0.30;
  return `M ${a.x} ${a.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${b.x} ${b.y}`;
};

const bez = (p0: number, p1: number, p2: number, p3: number, u: number) => {
  const v = 1 - u;
  return v * v * v * p0 + 3 * v * v * u * p1 + 3 * v * u * u * p2 + u * u * u * p3;
};

const linkPoint = (i: number, u: number) => {
  const a = NODES[i];
  const b = NODES[i + 1];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const c1x = a.x + dx * 0.30 - dy * 0.34;
  const c1y = a.y + dy * 0.30;
  const c2x = b.x - dx * 0.30 + dy * 0.34;
  const c2y = b.y - dy * 0.30;
  return {
    x: bez(a.x, c1x, c2x, b.x, u),
    y: bez(a.y, c1y, c2y, b.y, u),
  };
};

const Pill: React.FC<{label: string; serif?: boolean; scaleX: number; rotateZ: number; active: number}> = ({
  label,
  serif,
  scaleX,
  rotateZ,
  active,
}) => (
  <div
    style={{
      width: 520,
      height: 130,
      borderRadius: 65,
      background:
        'linear-gradient(100deg, #0b2006 0%, #1f5206 34%, #59a90c 62%, #96e018 82%, #c2fa3c 100%)',
      border: '2px solid rgba(155,224,0,0.95)',
      boxShadow: `0 0 ${36 + active * 22}px rgba(140,222,10,${0.3 + active * 0.18}), inset 0 0 34px rgba(170,245,40,${0.22 + active * 0.12})`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: COLORS.text,
      fontSize: serif ? 52 : 56,
      fontFamily: serif
        ? 'Georgia, "Times New Roman", serif'
        : '"Microsoft YaHei", "PingFang SC", "Noto Sans SC", sans-serif',
      fontStyle: serif ? 'italic' : 'normal',
      letterSpacing: serif ? 1 : 3,
      textShadow: '0 0 18px rgba(200,255,140,0.55), 0 0 40px rgba(140,230,20,0.3)',
      transform: `scaleX(${scaleX}) rotate(${rotateZ}deg)`,
    }}
  >
    {label}
  </div>
);

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = sampleCam(t);

  // 标题：开头可见，随相机下潜淡出
  const titleLift = interpolate(cam.cy, [74, 700], [0, 220], {extrapolateRight: 'clamp'});
  const titleOpacity = interpolate(t, [0.9, 1.9], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  // 巡游光点：沿着已经走过/正在走的连线移动
  const travel = interpolate(t, [0, 7.5], [0, 7], {easing: Easing.inOut(Easing.quad)});
  const segIndex = Math.min(6, Math.floor(travel));
  const segU = Math.min(1, travel - segIndex);
  const dot = linkPoint(segIndex, segU);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      {/* 背景光晕 */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 45% at 50% 30%, rgba(120,205,25,0.14) 0%, rgba(0,0,0,0) 70%),
            radial-gradient(70% 50% at 50% 105%, rgba(120,205,25,0.16) 0%, rgba(0,0,0,0) 65%),
            linear-gradient(180deg, #0a0f06 0%, #060804 100%)`,
        }}
      />

      {/* 顶部标题 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 52 - titleLift,
          textAlign: 'center',
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: 124,
          letterSpacing: 8,
          color: '#ffffff',
          textShadow:
            '0 0 26px rgba(140,235,40,0.55), 0 0 70px rgba(110,200,25,0.45), 0 0 140px rgba(80,160,20,0.3)',
          opacity: titleOpacity,
        }}
      >
        CONTENT WORKFLOW
      </div>

      {/* 世界层 */}
      <AbsoluteFill
        style={{
          transform: `translate(${WIDTH / 2 - cam.cx * cam.sc}px, ${
            HEIGHT / 2 - cam.cy * cam.sc
          }px) scale(${cam.sc})`,
          transformOrigin: '0 0',
        }}
      >
        <svg
          width={3400}
          height={3800}
          style={{position: 'absolute', left: -900, top: -400, overflow: 'visible'}}
        >
          <g transform="translate(900, 400)">
            {NODES.slice(0, -1).map((_, i) => (
              <g key={i}>
                <path d={linkPath(i)} stroke="rgba(150,235,20,0.22)" strokeWidth={9} fill="none" />
                <path
                  d={linkPath(i)}
                  stroke={COLORS.line}
                  strokeWidth={2.4}
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.95}
                />
              </g>
            ))}
            <circle cx={dot.x} cy={dot.y} r={16} fill="rgba(190,255,90,0.35)" />
            <circle cx={dot.x} cy={dot.y} r={6} fill="#d9ff8a" />
          </g>
        </svg>

        {NODES.map((n) => {
          const sx = (n.x - cam.cx) * cam.sc + WIDTH / 2;
          const sy = (n.y - cam.cy) * cam.sc + HEIGHT / 2;
          const dx = (sx - WIDTH / 2) / (WIDTH / 2);
          const dyv = (sy - HEIGHT / 2) / (HEIGHT / 2);
          const rotateY = Math.max(-26, Math.min(26, -dx * 30));
          const rotateZ = Math.max(-6, Math.min(6, dx * 4 - dyv * 1.5));
          const scaleX = 1 - Math.abs(dx) * 0.12;
          const active = 1 - Math.min(1, Math.hypot(dx, dyv));
          return (
            <div
              key={n.id}
              style={{
                position: 'absolute',
                left: n.x - 260,
                top: n.y - 65,
                width: 520,
                height: 130,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                perspective: 1400,
              }}
            >
              <div style={{transform: `rotateY(${rotateY}deg)`}}>
                <Pill label={n.label} serif={n.serif} scaleX={scaleX} rotateZ={rotateZ} active={active} />
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* 暗角 */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background:
            'radial-gradient(75% 65% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};