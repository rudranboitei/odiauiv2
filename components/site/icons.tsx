export { OdiaUILogo } from "./odiaui-logo";

type IconProps = { className?: string };

const BRAND_MARK_PATH =
  "M447.5,1334.9C378.1,1328.8 318.8,1312.7 260.5,1284.0C210.4,1259.4 170.7,1230.9 131.0,1191.1C104.6,1164.7 85.8,1141.8 68.6,1115.1L63.9,1107.7L72.2,1115.1C180.6,1211.5 328.1,1251.5 503.5,1231.9C604.4,1220.7 718.1,1183.1 822.5,1126.5C879.6,1095.6 912.7,1075.3 1007.0,1013.5C1086.2,961.6 1100.2,952.8 1139.0,930.7C1189.1,902.0 1236.1,879.9 1279.4,864.4C1286.1,862.0 1291.1,860.1 1290.6,860.1C1289.0,860.0 1265.0,867.1 1250.8,871.9C1172.8,898.5 1108.4,930.4 991.0,1000.5C882.6,1065.2 841.5,1088.1 787.0,1114.0C677.1,1166.3 581.3,1193.9 474.5,1204.1C456.4,1205.8 398.5,1206.4 379.5,1205.1C302.4,1199.7 241.5,1184.8 182.8,1156.7C145.4,1138.9 113.5,1116.5 85.5,1088.5C39.9,1042.9 12.8,990.2 2.8,927.6C0.9,915.7 0.5,909.6 0.5,888.5C0.5,863.3 1.1,856.7 5.2,835.2C17.4,770.5 57.5,712.3 112.0,680.2C153.6,655.7 203.1,646.9 248.3,656.0C302.0,666.9 346.7,704.5 363.9,753.3C367.1,762.4 370.4,777.3 371.3,787.0C372.0,793.3 372.8,794.0 362.8,780.0C338.7,746.4 301.1,726.9 260.2,726.9C201.1,726.9 152.6,762.7 132.1,821.3C122.4,848.9 121.5,884.5 129.5,915.5C138.9,951.8 157.1,982.5 186.4,1011.5C218.0,1042.8 255.3,1065.0 304.5,1081.7C375.8,1105.8 466.9,1111.5 558.0,1097.4C598.4,1091.2 642.6,1080.3 678.0,1067.8C697.8,1060.9 694.9,1064.1 702.5,1040.8C716.1,999.2 729.8,938.2 732.6,906.6L733.3,898.6L729.4,901.0C727.3,902.3 719.4,907.2 712.0,911.8C673.0,936.3 602.6,986.9 560.1,1020.9C542.8,1034.8 541.9,1035.4 544.5,1031.4C549.1,1024.4 564.3,999.4 571.3,987.3C625.8,893.1 661.9,799.7 681.4,702.0C693.6,641.1 697.6,595.5 696.7,528.5C696.1,481.9 693.9,453.3 687.9,414.5C673.4,320.3 644.8,230.9 601.4,144.0C580.0,101.4 556.4,61.7 528.0,21.2C519.8,9.6 513.3,-0.0 513.6,-0.0C516.2,0.0 603.6,36.3 634.5,50.2C679.5,70.4 743.5,103.7 748.5,109.5C767.0,131.0 773.4,138.8 782.7,151.0C797.1,170.1 802.8,178.4 814.2,197.0C856.0,265.1 878.6,329.3 884.1,395.5C885.6,413.2 884.7,458.9 882.5,476.0C874.3,541.8 852.5,611.1 817.6,682.5C814.6,688.5 812.3,693.6 812.5,693.8C812.9,694.3 836.3,662.0 845.6,648.0C857.3,630.6 868.7,611.4 879.0,592.0C887.3,576.4 900.0,549.8 900.0,548.0C900.0,545.4 901.8,547.6 904.4,553.2C917.0,580.5 924.5,601.0 930.1,623.7C931.9,631.0 933.5,636.8 933.7,636.6C934.6,635.8 937.0,608.3 938.1,587.5C941.2,528.4 935.7,460.8 923.0,403.3C903.7,315.9 871.2,238.7 823.1,165.5C818.4,158.3 814.1,151.9 813.7,151.2C813.2,150.5 817.5,153.3 823.2,157.6C879.7,199.6 930.3,249.4 969.2,301.5C1035.0,389.6 1075.5,487.5 1090.9,595.5C1098.9,651.7 1098.0,717.3 1088.6,772.1C1085.5,789.6 1080.1,815.3 1079.0,816.9C1078.5,817.8 1076.2,816.6 1071.5,813.0C1063.5,806.9 1052.4,801.2 1041.6,797.6C1018.9,790.0 987.7,790.0 951.8,797.6C909.4,806.5 853.1,829.5 795.0,861.6L781.0,869.3L781.0,910.9C781.0,949.4 780.0,987.6 778.4,1016.3L777.7,1028.0L785.1,1024.9C799.2,1019.0 844.7,996.3 878.5,978.3C897.2,968.4 926.7,952.7 944.0,943.5C998.2,914.6 1055.0,886.9 1096.0,869.2C1217.7,816.6 1334.7,788.6 1451.8,784.0C1473.6,783.2 1504.0,783.7 1504.0,784.9C1503.9,785.2 1502.0,786.7 1499.7,788.2C1482.7,798.9 1455.5,821.7 1436.9,840.7C1392.7,885.9 1366.0,926.0 1323.5,1011.0C1283.4,1091.3 1258.8,1132.2 1227.2,1171.0C1214.7,1186.3 1178.7,1221.9 1163.0,1234.4C1102.0,1283.0 1027.1,1316.4 949.7,1329.5C912.3,1335.8 929.6,1335.4 682.5,1335.6C558.8,1335.7 453.0,1335.4 447.5,1334.9ZM363.7,971.9C402.1,919.7 440.9,841.9 459.6,779.8C471.7,739.3 479.6,698.9 484.2,654.5C485.9,637.9 485.9,566.8 484.2,548.5C475.5,455.7 446.7,366.1 398.7,282.5C394.3,274.8 387.8,264.1 384.3,258.6C380.8,253.2 378.1,248.6 378.3,248.4C378.5,248.2 384.3,250.4 391.1,253.4C404.4,259.2 521.8,309.3 549.0,320.8C558.1,324.6 574.7,331.7 586.0,336.4C638.5,358.5 644.9,361.4 645.3,363.5C651.8,393.1 656.9,423.3 659.9,450.5C664.1,488.0 664.5,496.7 664.5,544.5C664.4,595.3 663.2,613.6 657.4,654.0C646.7,728.0 625.7,801.2 595.7,868.4L589.5,882.2L570.5,887.5C529.8,898.9 492.8,912.7 448.5,933.3C421.5,945.8 412.5,950.2 387.2,963.3C373.1,970.6 361.2,976.7 360.7,976.9C360.2,977.1 361.5,974.8 363.7,971.9Z";

/** Crisp duotone icon library (subtle 18% interior fill + 1.6px clean stroke). */

export function BrandMark({ className = "h-7 w-auto shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 1504 1336" className={className} fill="none">
      <path fill="currentColor" fillRule="evenodd" d={BRAND_MARK_PATH} />
    </svg>
  );
}

export function ComponentIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="2.75" width="6" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.25" y="2.75" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.75" y="11.25" width="6" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.25" y="11.25" width="6" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function BlocksIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3" width="14.5" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <rect x="2.75" y="11" width="6.5" height="6" rx="1.6" stroke="currentColor" strokeWidth="1.5" />
      <rect x="11.25" y="11" width="6" height="6" rx="1.6" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TemplatesIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3" width="14.5" height="14" rx="2.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2.75 7.25h14.5M7.5 7.25V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function DocsIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M5 2.75h6.5L15.75 7v10.25a1.25 1.25 0 0 1-1.25 1.25H5A1.25 1.25 0 0 1 3.75 17.25V4A1.25 1.25 0 0 1 5 2.75Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M11.5 2.75V7h4.25M7 10.75h6M7 13.75h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HomeIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M3.25 8.75 10 3l6.75 5.75v7.5a1.25 1.25 0 0 1-1.25 1.25h-11a1.25 1.25 0 0 1-1.25-1.25v-7.5Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 17.5V12a2 2 0 0 1 4 0v5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function BookIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M3.5 4.25A1.5 1.5 0 0 1 5 2.75h4.25a2 2 0 0 1 2 2v12.5a1.5 1.5 0 0 0-1.5-1.5H5a1.5 1.5 0 0 1-1.5-1.5v-10Zm13 0A1.5 1.5 0 0 0 15 2.75h-3.75v13H15a1.5 1.5 0 0 0 1.5-1.5v-10Z"
        fill="currentColor"
        fillOpacity="0.15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScaleIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M10 3v13.5M6.5 16.5h7M4.5 6.5h11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.5 6.5 2.75 11a2 2 0 0 0 3.5 0L4.5 6.5Zm11 0L13.75 11a2 2 0 0 0 3.5 0L15.5 6.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChatBubbleIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M3.5 5.25A2.25 2.25 0 0 1 5.75 3h8.5a2.25 2.25 0 0 1 2.25 2.25v6.5A2.25 2.25 0 0 1 14.25 14H8.5l-3.75 3v-3H5.75A2.25 2.25 0 0 1 3.5 11.75v-6.5Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M7.25 7.75h5.5M7.25 10.25h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TypeMotionIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="3" y="3.5" width="14" height="13" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.5 7.5h7M10 7.5v5.75" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function TerminalDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3.5" width="14.5" height="13" rx="2.5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.25 8l2.5 2-2.5 2M10.25 12h3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EyeDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M2.5 10s2.75-4.75 7.5-4.75S17.5 10 17.5 10s-2.75 4.75-7.5 4.75S2.5 10 2.5 10Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="10" r="2.25" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CodeDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.75" y="3.5" width="14.5" height="13" rx="2.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 8l-2.25 2L8 12M12 8l2.25 2L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CopyDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="7" y="7" width="9.5" height="9.5" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.5" />
      <path d="M5 12.75H4.75A1.75 1.75 0 0 1 3 11V4.75A1.75 1.75 0 0 1 4.75 3H11a1.75 1.75 0 0 1 1.75 1.75V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SearchIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="9" cy="9" r="5.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13.25 13.25 3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ReplayIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path
        d="M4.5 9.5a5.5 5.5 0 1 1 1.4 3.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4.25 5.5v4h4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExpandIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="3" y="3" width="14" height="14" rx="2.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M12.5 3.75h3.75V7.5M7.5 16.25H3.75V12.5M16 4l-4.25 4.25M4 16l4.25-4.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ExternalIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M11 4h5v5M15.75 4.25 9.5 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 11.75v3a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V6a1.5 1.5 0 0 1 1.5-1.5h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SidebarIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.5" y="3.25" width="15" height="13.5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M2.5 5.75A2.5 2.5 0 0 1 5 3.25h3v13.5H5a2.5 2.5 0 0 1-2.5-2.5v-8.5Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      <path d="M8 3.25v13.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4.5 7h1.75M4.5 9.75h1.75M4.5 12.5h1.25"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GitHubIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export function XIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`${className} fill-none stroke-current`}
      strokeWidth={1.45}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 2.75h2.6l7.4 10.5h-2.6L3 2.75Z" />
      <path d="M12.5 2.75L3.5 13.25" />
    </svg>
  );
}

export function CategoryIcon({
  category,
  className = "size-4 shrink-0",
}: {
  category: string;
  className?: string;
}) {
  const key = category.toLowerCase();
  if (key.startsWith("block")) return <BlocksIcon className={className} />;
  if (key.startsWith("template")) return <TemplatesIcon className={className} />;
  if (key.startsWith("text")) return <TypeMotionIcon className={className} />;
  return <ComponentIcon className={className} />;
}

/* Additional custom duotone geometric icons replacing generic library icons */

export function LayersDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M10 2.75 17 6.5 10 10.25 3 6.5 10 2.75Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M3 10.25 10 14l7-3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 13.75 10 17.5l7-3.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhysicsDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="10" cy="10" r="2.2" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="10" cy="10" rx="7.2" ry="3" transform="rotate(-30 10 10)" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="10" cy="10" rx="7.2" ry="3" transform="rotate(30 10 10)" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function PointerDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M4.25 3.25 15.5 9.25l-4.9 1.55L9 15.75 4.25 3.25Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11.75 11.75 15.5 15.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CraftDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M10 2.5 11.75 7.25 16.5 9 11.75 10.75 10 15.5 8.25 10.75 3.5 9 8.25 7.25 10 2.5Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.45" strokeLinejoin="round" />
      <circle cx="15.5" cy="15.25" r="1.25" fill="currentColor" />
    </svg>
  );
}

export function CheckDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="10" cy="10" r="7.25" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.4" />
      <path d="m7 10.2 2.05 2.05L13.4 7.9" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M4.25 10h11.5M11.25 5.5 15.75 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M10 15.75V4.25M5.5 8.75 10 4.25l4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeftIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M12.25 5.25 7.5 10l4.75 4.75" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M7.75 5.25 12.5 10l-4.75 4.75" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="m5.5 5.5 9 9m0-9-9 9" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  );
}

export function DesktopDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.5" y="3.5" width="15" height="10" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 16.5h6M10 13.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MobileDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="5.75" y="2.5" width="8.5" height="15" rx="2.2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.75 14.75h2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SunDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="10" cy="10" r="3.4" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 2.5v1.8M10 15.7v1.8M2.5 10h1.8M15.7 10h1.8M4.7 4.7l1.3 1.3M14 14l1.3 1.3M15.3 4.7 14 6M6 14l-1.3 1.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MoonDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M15.8 11.9A6.2 6.2 0 0 1 8.1 4.2a6.4 6.4 0 1 0 7.7 7.7Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

export function FilterDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M3.5 5.5h13M3.5 10h13M3.5 14.5h13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="7" cy="5.5" r="1.9" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="13" cy="10" r="1.9" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="8.5" cy="14.5" r="1.9" fill="var(--bg)" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function SortDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <path d="M6.25 4.25v11.5M3.5 13l2.75 2.75L9 13M11.5 5.5h5M11.5 9.5h3.5M11.5 13.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PanelCollapseIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.5" y="3.25" width="15" height="13.5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.5 3.25v13.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m12.75 8-2 2 2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PanelExpandIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <rect x="2.5" y="3.25" width="15" height="13.5" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7.5 3.25v13.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="m10.75 8 2 2-2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InfoDuotoneIcon({ className = "size-4 shrink-0" }: IconProps) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="10" cy="10" r="7.25" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.45" />
      <path d="M10 9.25v4.25" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10" cy="6.6" r="0.95" fill="currentColor" />
    </svg>
  );
}
