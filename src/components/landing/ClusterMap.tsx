import styles from "@/app/landing.module.css";

type Point = [number, number];
type Leaf = { label: string; at: Point };
type Hub = { label: string; color: string; at: Point; leaves: Leaf[] };

type Layout = {
  viewBox: string;
  center: Point;
  sizes: {
    ring: number;
    centerGlow: number;
    center: number;
    hubGlow: number;
    hub: number;
    leaf: number;
    leafGap: number;
    leafText: number;
    hubText: number;
    centerText: number;
  };
  hubs: Hub[];
};

const desktop: Layout = {
  viewBox: "0 0 720 600",
  center: [360, 310],
  sizes: { ring: 90, centerGlow: 80, center: 66, hubGlow: 45, hub: 34, leaf: 9, leafGap: 23, leafText: 14, hubText: 13, centerText: 19 },
  hubs: [
    { label: "Cloud", color: "#ffa04d", at: [222, 152], leaves: [{ label: "AWS", at: [140.3, 159.1] }, { label: "EKS", at: [169.3, 89.2] }, { label: "IAM", at: [243.2, 72.8] }] },
    { label: "Delivery", color: "#3fe8a8", at: [498, 152], leaves: [{ label: "Jenkins", at: [476.8, 72.8] }, { label: "ArgoCD", at: [550.7, 89.2] }, { label: "GitHub Actions", at: [579.7, 159.1] }] },
    { label: "Network", color: "#4fe0ff", at: [572, 325], leaves: [{ label: "Istio", at: [625.8, 263.1] }, { label: "NGINX", at: [653.9, 329.3] }, { label: "Cloudflare", at: [619, 392.2] }] },
    { label: "Security", color: "#ff6392", at: [480, 468], leaves: [{ label: "Trivy", at: [561.9, 472.3] }, { label: "Vault", at: [527, 535.2] }, { label: "CVE patching", at: [450.6, 544.6] }] },
    { label: "Observe", color: "#bd8cff", at: [240, 468], leaves: [{ label: "Grafana", at: [230, 549.4] }, { label: "Prometheus", at: [166.9, 505.2] }] },
    { label: "Infra", color: "#5a9bff", at: [148, 325], leaves: [{ label: "Terraform", at: [101, 392.2] }, { label: "Karpenter", at: [66.1, 329.3] }, { label: "Helm", at: [94.2, 263.1] }] },
  ],
};

const phone: Layout = {
  viewBox: "0 32 360 448",
  center: [180, 250],
  sizes: { ring: 70, centerGlow: 60, center: 46, hubGlow: 38, hub: 27, leaf: 7, leafGap: 19, leafText: 12, hubText: 10, centerText: 14 },
  hubs: [
    { label: "Cloud", color: "#ffa04d", at: [107, 122], leaves: [{ label: "AWS", at: [47.7, 112.6] }, { label: "EKS", at: [118.4, 63.1] }] },
    { label: "Delivery", color: "#3fe8a8", at: [253, 122], leaves: [{ label: "Jenkins", at: [241.6, 63.1] }, { label: "ArgoCD", at: [312.3, 112.6] }] },
    { label: "Network", color: "#4fe0ff", at: [289, 250], leaves: [{ label: "Istio", at: [317.2, 197] }, { label: "NGINX", at: [317.2, 303] }] },
    { label: "Security", color: "#ff6392", at: [253, 378], leaves: [{ label: "Trivy", at: [312.3, 387.4] }, { label: "Vault", at: [241.6, 436.9] }] },
    { label: "Observe", color: "#bd8cff", at: [107, 378], leaves: [{ label: "Grafana", at: [118.4, 436.9] }, { label: "Prometheus", at: [47.7, 387.4] }] },
    { label: "Infra", color: "#5a9bff", at: [71, 250], leaves: [{ label: "Terraform", at: [42.8, 303] }, { label: "Karpenter", at: [42.8, 197] }] },
  ],
};

const origin = ([x, y]: Point) => ({ transformOrigin: `${x}px ${y}px` });
const seconds = (value: number) => `${Math.round(value * 100) / 100}s`;

function Edge({
  from,
  to,
  color,
  spoke,
  delay,
}: {
  from: Point;
  to: Point;
  color: string;
  spoke?: boolean;
  delay: number;
}) {
  const line = { x1: from[0], y1: from[1], x2: to[0], y2: to[1] };
  return (
    <>
      <line {...line} stroke={color} strokeWidth={spoke ? 2.6 : 1.8} strokeOpacity={0.75} className={spoke ? styles.drawSpoke : styles.drawLeaf} />
      <line {...line} stroke="#fff" strokeWidth={spoke ? 4 : 3.2} strokeLinecap="round" strokeDasharray="3 237" className={spoke ? styles.flowSpoke : styles.flowLeaf} style={{ animationDelay: seconds(-delay) }} />
    </>
  );
}

function ClusterSvg({ layout, className }: { layout: Layout; className: string }) {
  const { center, sizes, hubs } = layout;
  return (
    <svg viewBox={layout.viewBox} role="img" aria-label="Skill cluster: cloud, delivery, network, security, observability and infrastructure tools, all connected" className={className}>
      <circle cx={center[0]} cy={center[1]} r={sizes.ring} fill="none" stroke="#7fd6ff" strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="2 12" className={styles.spin} style={origin(center)} />
      {hubs.map((hub, i) => (
        <Edge key={hub.label} from={center} to={hub.at} color={hub.color} spoke delay={0.45 * i} />
      ))}
      {hubs.map((hub, i) => {
        const swing = { animationDuration: seconds([7, 8.5, 10][i % 3]), animationDelay: seconds(-1.3 * i) };
        const [x, y] = hub.at;
        return (
          <g key={hub.label}>
            <g className={styles.swing} style={{ ...origin(hub.at), ...swing }}>
              {hub.leaves.map((leaf, j) => (
                <Edge key={leaf.label} from={hub.at} to={leaf.at} color={hub.color} delay={0.3 * i + 0.7 * j} />
              ))}
              {hub.leaves.map((leaf, j) => (
                <g key={leaf.label} className={styles.unswing} style={{ ...origin(leaf.at), ...swing }}>
                  <circle cx={leaf.at[0]} cy={leaf.at[1]} r={sizes.leaf} fill={hub.color} className={styles.grow} style={{ filter: `drop-shadow(0 0 7px ${hub.color})`, animationDelay: j % 2 ? "-0.8s" : "0s" }} />
                  <text x={leaf.at[0]} y={leaf.at[1] + sizes.leafGap} textAnchor="middle" fill="#eef1ff" fontSize={sizes.leafText} className={styles.leafLabel}>
                    {leaf.label}
                  </text>
                </g>
              ))}
            </g>
            <circle cx={x} cy={y} r={sizes.hubGlow} fill={hub.color} className={styles.pulse} style={{ animationDelay: seconds(-0.5 * i) }} />
            <circle cx={x} cy={y} r={sizes.hub} fill="#0b1030" stroke={hub.color} strokeWidth={2.5} style={{ filter: `drop-shadow(0 0 9px ${hub.color})` }} />
            <text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontSize={hub.label.length > 7 ? sizes.hubText - 1 : sizes.hubText} fontWeight={700}>
              {hub.label}
            </text>
          </g>
        );
      })}
      <circle cx={center[0]} cy={center[1]} r={sizes.centerGlow} fill="#5a9bff" className={styles.pulseCenter} />
      <circle cx={center[0]} cy={center[1]} r={sizes.center} fill="#121a4a" stroke="#fff" strokeWidth={2} style={{ filter: "drop-shadow(0 0 18px #6aa6ff)" }} />
      <text x={center[0]} y={center[1]} textAnchor="middle" fill="#fff" fontSize={sizes.centerText} fontWeight={800}>
        DevOps
      </text>
      <text x={center[0]} y={center[1] + sizes.centerText} textAnchor="middle" fill="#9fd4ff" fontSize={sizes.centerText > 16 ? 12 : 10}>
        production
      </text>
    </svg>
  );
}

export default function ClusterMap() {
  return (
    <>
      <ClusterSvg layout={desktop} className={styles.mapWide} />
      <ClusterSvg layout={phone} className={styles.mapNarrow} />
    </>
  );
}
