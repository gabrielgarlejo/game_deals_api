import { Deal } from "./types.js";

async function getExchangeRate(): Promise<number> {
  try {
    const response = await fetch(
      "https://api.frankfurter.app/latest?from=USD&to=PHP",
    );
    const data = (await response.json()) as { rates: { PHP: number } };
    return data.rates.PHP;
  } catch {
    return 58;
  }
}

function convertToPHP(usdPrice: string, rate: number): string {
  const php = parseFloat(usdPrice) * rate;
  return `&#8369;${Math.round(php).toLocaleString("en-PH")}`;
}

export function generateEmailHtml(
  dealsMap: Map<string, Deal[]>,
  rate: number,
): string {
  const date = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const storeLogos: Record<string, string> = {
    Steam: "&#x25B6;",
    GOG: "&#x2605;",
    "GreenMan Gaming": "&#x25C6;",
    "Humble Store": "&#x2665;",
    Gamesplanet: "&#x25CF;",
    Fanatical: "&#x26A1;",
    "Epic Games Store": "&#x2B22;",
  };

  const storeAccents: Record<string, string> = {
    Steam: "#00f0ff",
    GOG: "#ff0077",
    "GreenMan Gaming": "#00ff88",
    "Humble Store": "#ff6600",
    Gamesplanet: "#aa44ff",
    Fanatical: "#f0ff00",
    "Epic Games Store": "#00ccff",
  };

  let dealsHtml = "";
  for (const [store, deals] of dealsMap) {
    const icon = storeLogos[store] || "&#x25AA;";
    const accent = storeAccents[store] || "#00f0ff";

    const rowsHtml = deals
      .map((deal) => {
        const savings = Math.round(parseFloat(deal.savings));
        const phpPrice = convertToPHP(deal.salePrice, rate);
        const phpNormal = convertToPHP(deal.normalPrice, rate);

        const badgeBg =
          savings >= 90
            ? "#ff0077"
            : savings >= 75
              ? "#ff3300"
              : savings >= 60
                ? "#f0ff00"
                : "#00ff88";
        const badgeText = savings >= 75 ? "#ffffff" : "#04060f";

        return `
        <tr>
          <td style="
            padding: 12px 16px;
            border-bottom: 1px solid #0e1628;
            vertical-align: middle;
          ">
            <div style="
              font-family: 'Rajdhani', 'Arial Narrow', Arial, sans-serif;
              font-size: 14px;
              font-weight: 700;
              color: #c8d4f0;
              letter-spacing: .5px;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
              max-width: 280px;
            ">${deal.title}</div>
            <div style="margin-top:5px; display:flex; align-items:center; gap:8px;">
              <span style="
                background: ${badgeBg};
                color: ${badgeText};
                font-family: 'Share Tech Mono', 'Courier New', monospace;
                font-size: 10px;
                font-weight: 700;
                padding: 2px 7px;
                letter-spacing: 1px;
                clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
                display:inline-block;
              ">-${savings}%</span>
              <span style="
                font-family: 'Share Tech Mono', 'Courier New', monospace;
                font-size: 10px;
                color: #3a4860;
                letter-spacing:.5px;
              ">MC:${deal.dealRating}</span>
            </div>
          </td>
          <td style="
            padding: 12px 16px 12px 0;
            text-align: right;
            vertical-align: middle;
            white-space: nowrap;
          ">
            <div style="
              font-family: 'Share Tech Mono', 'Courier New', monospace;
              font-size: 18px;
              font-weight: 700;
              color: ${accent};
              text-shadow: 0 0 10px ${accent}99;
            ">${phpPrice}</div>
            <div style="
              font-family: 'Share Tech Mono', 'Courier New', monospace;
              font-size: 11px;
              color: #3a4060;
              text-decoration: line-through;
            ">${phpNormal}</div>
          </td>
        </tr>
      `;
      })
      .join("");

    dealsHtml += `
      <tr><td style="padding: 28px 0 0;">
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:2px;">
          <tr>
            <td style="
              padding: 10px 16px;
              background: linear-gradient(90deg, ${accent}22 0%, transparent 100%);
              border-left: 3px solid ${accent};
            ">
              <span style="
                font-family: 'Orbitron', 'Arial', sans-serif;
                font-size: 13px;
                font-weight: 700;
                color: ${accent};
                text-transform: uppercase;
                letter-spacing: 3px;
                text-shadow: 0 0 12px ${accent}88;
              ">${icon}&nbsp;&nbsp;${store}</span>
            </td>
            <td style="padding-right:16px; text-align:right;">
              <span style="
                font-family: 'Share Tech Mono', 'Courier New', monospace;
                font-size: 10px;
                color: ${accent}66;
                letter-spacing: 2px;
              ">${deals.length} DEALS</span>
            </td>
          </tr>
        </table>
        <table width="100%" cellpadding="0" cellspacing="0" style="
          background: #080c18;
          border: 1px solid #0e1628;
          border-left: 1px solid ${accent}44;
        ">
          ${rowsHtml}
        </table>
      </td></tr>
    `;
  }

  const totalDeals = Array.from(dealsMap.values()).reduce(
    (sum, d) => sum + d.length,
    0,
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Game Deals – ${date}</title>
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Share+Tech+Mono&family=Rajdhani:wght@600;700&display=swap" rel="stylesheet">
</head>
<body style="
  margin:0; padding:0;
  background: #04060f;
  font-family: 'Rajdhani', 'Arial Narrow', Arial, sans-serif;
">

<table width="100%" cellpadding="0" cellspacing="0" style="
  background:
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 3px,
      rgba(0,0,0,.18) 3px,
      rgba(0,0,0,.18) 4px
    ),
    linear-gradient(160deg, #04060f 0%, #070514 50%, #04060f 100%);
  padding: 32px 16px 56px;
">
<tr><td align="center">

  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">

    <tr><td style="
      background: linear-gradient(135deg, #04060f 0%, #0a0618 60%, #04060f 100%);
      border: 1px solid #00f0ff;
      box-shadow: 0 0 24px #00f0ff33, inset 0 0 60px rgba(0,240,255,.03);
      padding: 36px 32px 28px;
      text-align: center;
      position: relative;
    ">
      <div style="
        width: 60px; height: 1px;
        background: linear-gradient(90deg, transparent, #00f0ff, transparent);
        margin: 0 auto 20px;
      "></div>

      <h1 style="
        margin: 0;
        font-family: 'Orbitron', 'Arial', sans-serif;
        font-size: 28px;
        font-weight: 900;
        color: #ffffff;
        letter-spacing: 6px;
        text-transform: uppercase;
        text-shadow: 0 0 20px #00f0ffcc, 0 0 40px #00f0ff66;
      ">GAME DEALS</h1>

      <p style="
        margin: 10px 0 0;
        font-family: 'Share Tech Mono', 'Courier New', monospace;
        font-size: 11px;
        color: #00f0ff88;
        letter-spacing: 3px;
        text-transform: uppercase;
      ">${date}</p>

      <div style="
        width: 60px; height: 1px;
        background: linear-gradient(90deg, transparent, #00f0ff, transparent);
        margin: 20px auto 0;
      "></div>
    </td></tr>

    <tr><td style="padding: 2px 0 0;">
      <table width="100%" cellpadding="0" cellspacing="0" style="
        background: #080c18;
        border: 1px solid #0e1628;
        border-top: none;
      ">
        <tr>
          <td align="center" style="padding: 20px 0; border-right: 1px solid #0e1628;">
            <div style="
              font-family: 'Orbitron', 'Arial', sans-serif;
              font-size: 30px;
              font-weight: 900;
              color: #00f0ff;
              text-shadow: 0 0 16px #00f0ffaa;
              line-height:1;
            ">${totalDeals}</div>
            <div style="
              font-family: 'Share Tech Mono', 'Courier New', monospace;
              font-size: 9px;
              color: #3a4860;
              letter-spacing: 2px;
              text-transform: uppercase;
              margin-top: 5px;
            ">TOTAL DEALS</div>
          </td>
          <td align="center" style="padding: 20px 0; border-right: 1px solid #0e1628;">
            <div style="
              font-family: 'Orbitron', 'Arial', sans-serif;
              font-size: 30px;
              font-weight: 900;
              color: #00ff88;
              text-shadow: 0 0 16px #00ff88aa;
              line-height:1;
            ">50%+</div>
            <div style="
              font-family: 'Share Tech Mono', 'Courier New', monospace;
              font-size: 9px;
              color: #3a4860;
              letter-spacing: 2px;
              text-transform: uppercase;
              margin-top: 5px;
            ">MIN SAVINGS</div>
          </td>
          <td align="center" style="padding: 20px 0;">
            <div style="
              font-family: 'Orbitron', 'Arial', sans-serif;
              font-size: 30px;
              font-weight: 900;
              color: #f0ff00;
              text-shadow: 0 0 16px #f0ff00aa;
              line-height:1;
            ">8+</div>
            <div style="
              font-family: 'Share Tech Mono', 'Courier New', monospace;
              font-size: 9px;
              color: #3a4860;
              letter-spacing: 2px;
              text-transform: uppercase;
              margin-top: 5px;
            ">RATING</div>
          </td>
        </tr>
      </table>
    </td></tr>

    <tr><td style="
      padding: 16px;
      text-align: center;
      background: #080c18;
      border: 1px solid #0e1628;
    ">
      <p style="
        margin: 0;
        font-family: 'Share Tech Mono', 'Courier New', monospace;
        font-size: 10px;
        color: #6a7a90;
        letter-spacing: 1px;
      ">* PRICES IN PHP ARE ESTIMATES BASED ON EXCHANGE RATES</p>
    </td></tr>

    ${dealsHtml}

  </table>
</td></tr>
</table>
</body>
</html>`;
}

export async function getRate(): Promise<number> {
  return getExchangeRate();
}
