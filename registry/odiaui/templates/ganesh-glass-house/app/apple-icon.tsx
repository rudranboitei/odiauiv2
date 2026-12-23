import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const ICON_SVG =
  "data:image/svg+xml;base64," +
  "PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0OCA0OCI+PHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiByeD0iMTEiIGZpbGw9IiMyYTBmZDAiLz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PHBhdGggZD0iTTEwIDIydjE4aDI4VjIyIiBzdHJva2Utd2lkdGg9IjQiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjE4Ii8+PHBhdGggZD0iTTUgMjRMMjQgOGwxOSAxNiIgc3Ryb2tlLXdpZHRoPSI0LjQiLz48cGF0aCBkPSJNMTcgMzZsMTEtMTEiIHN0cm9rZS13aWR0aD0iMyIgb3BhY2l0eT0iLjgiLz48L2c+PC9zdmc+Cg==";

export default function AppleIcon() {
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={ICON_SVG} width={180} height={180} alt="" />
    ),
    size,
  );
}
