
// archivo: api/precios.js

export default function handler(req, res) {
  // Tus precios personalizados BullChain 💎
  const precios = {
    bitcoin: "BTC 💰 Compra: $265,000 | Venta: $270,000",
    usdt: "USDT 💵 Compra: $4,150 | Venta: $4,200",
    skrill: "Skrill 💳 Compra: $4,000 | Venta: $4,100",
    actualizado: "4 de noviembre, 2025 - 2:00 p.m."
  };

  res.status(200).json(precios);
}
