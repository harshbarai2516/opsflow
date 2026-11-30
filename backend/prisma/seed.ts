/**
 * OpsFlow demo seed: loads clearly fictional SAMPLE data so the live demo has
 * something to show. It follows the same rules as the API:
 *   - confirming an order deducts stock, writes SALE inventory transactions
 *     and creates an invoice
 *   - payments only exist on invoices and never exceed the invoice total
 *   - invoice status is UNPAID / PARTIALLY_PAID / PAID from the payments
 *
 * Usage (from /backend):
 *   ALLOW_SEED=true npm run seed
 *
 * WARNING: this DELETES all rows in every OpsFlow table first, so it only
 * belongs on a demo database. Re-run it before sharing the link to move the
 * dates forward (the dashboard chart shows the last 7 days).
 */
import "dotenv/config";
import fs from "node:fs";
import bcrypt from "bcrypt";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

if (process.env.ALLOW_SEED !== "true") {
    console.error(
        "Refusing to run: this script wipes all data. Re-run with ALLOW_SEED=true on a DEMO database only."
    );
    process.exit(1);
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not defined");

// --- Replace old prisma setup with this ---
const ca = fs.readFileSync(
    new URL("../certs/aiven-ca.pem", import.meta.url),
    "utf8"
);

const url = new URL(connectionString);
url.searchParams.delete("sslmode"); // removes conflicting sslmode param from connection string

const prisma = new PrismaClient({
    adapter: new PrismaPg({
        connectionString: url.toString(),
        ssl: {
            ca,
            rejectUnauthorized: true,
        },
    }),
});

const DEMO_PASSWORD = process.env.SEED_PASSWORD ?? "Demo@12345";

// ---------- small deterministic random so reruns look the same ----------
let seed = 20260101;
function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
}
const pick = <T>(list: readonly T[]): T => list[Math.floor(rand() * list.length)] as T;
const between = (min: number, max: number, step = 1) =>
    min + Math.floor(rand() * ((max - min) / step + 1)) * step;

const DAY = 24 * 60 * 60 * 1000;
const now = Date.now();
function daysAgo(days: number, hourOffset = 0) {
    // working-hours timestamp `days` ago; never in the future
    const d = new Date(now - days * DAY);
    d.setHours(10 + hourOffset, between(0, 59), 0, 0);
    return d.getTime() > now ? new Date(now - 30 * 60 * 1000) : d;
}
const ymd = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;

// ---------- reference data (all fictional) ----------
const PRODUCTS = [
    { name: "Vindhya PPC Cement 50kg", sku: "CEM-VND-PPC50", category: "Cement", brand: "Vindhya", unit: "bag", buy: 340, sell: 385, min: 100, qty: [20, 200, 10], final: 640 },
    { name: "Shakti OPC 53 Cement 50kg", sku: "CEM-SHK-OPC53", category: "Cement", brand: "Shakti", unit: "bag", buy: 365, sell: 410, min: 100, qty: [20, 150, 10], final: 8 },
    { name: "TMT Steel Bar 8mm", sku: "STL-TMT-08", category: "Steel", brand: "Konark", unit: "kg", buy: 58, sell: 66, min: 500, qty: [200, 1500, 100], final: 4200 },
    { name: "TMT Steel Bar 10mm", sku: "STL-TMT-10", category: "Steel", brand: "Konark", unit: "kg", buy: 57, sell: 65, min: 500, qty: [200, 1500, 100], final: 3100 },
    { name: "TMT Steel Bar 12mm", sku: "STL-TMT-12", category: "Steel", brand: "Konark", unit: "kg", buy: 56, sell: 64, min: 500, qty: [300, 2000, 100], final: 5 },
    { name: "TMT Steel Bar 16mm", sku: "STL-TMT-16", category: "Steel", brand: "Konark", unit: "kg", buy: 56, sell: 63, min: 500, qty: [300, 2000, 100], final: 2600 },
    { name: "MS Angle 40x40x5mm (6m)", sku: "STL-ANG-4040", category: "Steel", brand: "Konark", unit: "piece", buy: 880, sell: 980, min: 20, qty: [5, 40, 5], final: 70 },
    { name: "Binding Wire 20kg Coil", sku: "STL-BW-20", category: "Steel", brand: "Konark", unit: "coil", buy: 1380, sell: 1560, min: 5, qty: [1, 6, 1], final: 9 },
    { name: "Red Clay Bricks", sku: "BRK-RED-STD", category: "Building Material", brand: "Local Kiln", unit: "piece", buy: 7, sell: 9, min: 2000, qty: [500, 5000, 500], final: 14000 },
    { name: "M-Sand (per tonne)", sku: "BLD-MSAND-T", category: "Building Material", brand: "Local Quarry", unit: "tonne", buy: 950, sell: 1150, min: 10, qty: [3, 20, 1], final: 46 },
    { name: "PVC Pipe 4in (6m)", sku: "HW-PVC-4IN", category: "Hardware", brand: "Aqua", unit: "piece", buy: 640, sell: 760, min: 10, qty: [2, 20, 2], final: 36 },
    { name: "Plywood 18mm Sheet", sku: "HW-PLY-18", category: "Hardware", brand: "Timber Co", unit: "sheet", buy: 1850, sell: 2150, min: 10, qty: [2, 15, 1], final: 7 },
    { name: "Exterior Emulsion Paint 20L", sku: "HW-PNT-EXT20", category: "Hardware", brand: "Rangoli", unit: "bucket", buy: 4200, sell: 4900, min: 5, qty: [1, 6, 1], final: 24 },
    { name: "Iron Nails 2in", sku: "HW-NAIL-2", category: "Hardware", brand: "Konark", unit: "kg", buy: 62, sell: 78, min: 30, qty: [10, 60, 5], final: 180 },
] as const;

const CUSTOMERS = [
    { name: "Rakesh Patil", company: "Patil Brothers Contractors", city: "Nagpur", credit: 300000 },
    { name: "Anita Deshmukh", company: "Deshmukh Infra Works", city: "Nagpur", credit: 500000 },
    { name: "Imran Sheikh", company: "Sheikh Builders & Developers", city: "Wardha", credit: 250000 },
    { name: "Sunil Gupta", company: "Gupta Hardware & Paints", city: "Nagpur", credit: 150000 },
    { name: "Meena Joshi", company: "Joshi Constructions", city: "Amravati", credit: 400000 },
    { name: "Vikram Rathod", company: "Rathod Fabricators", city: "Nagpur", credit: 200000 },
    { name: "Prakash Wankhede", company: "Wankhede Housing Pvt Ltd", city: "Chandrapur", credit: 600000 },
    { name: "Farida Khan", company: "Khan Steel Mart", city: "Nagpur", credit: 180000 },
] as const;

const EMPLOYEES = [
    { first: "Aarav", last: "Kulkarni", dept: "Management", title: "Operations Manager", salary: 60000 },
    { first: "Neha", last: "Bhagat", dept: "Sales", title: "Sales Executive", salary: 32000 },
    { first: "Rohit", last: "Meshram", dept: "Warehouse", title: "Store Keeper", salary: 26000 },
    { first: "Kavita", last: "Raut", dept: "Accounts", title: "Accounts Assistant", salary: 30000 },
] as const;

const METHODS = ["UPI", "BANK_TRANSFER", "CASH", "CHEQUE"] as const;

type Plan = { daysAgo: number; status: "PENDING" | "CONFIRMED" | "DISPATCHED" | "DELIVERED" | "CANCELLED"; pay: "none" | "partial" | "full" };

// 7-day window feeds the dashboard trend; older orders give history.
const ORDER_PLAN: Plan[] = [
    // today / last 7 days
    { daysAgo: 0, status: "PENDING", pay: "none" },
    { daysAgo: 0, status: "CONFIRMED", pay: "none" },
    { daysAgo: 1, status: "CONFIRMED", pay: "partial" },
    { daysAgo: 1, status: "DISPATCHED", pay: "none" },
    { daysAgo: 1, status: "PENDING", pay: "none" },
    { daysAgo: 2, status: "DISPATCHED", pay: "partial" },
    { daysAgo: 2, status: "DELIVERED", pay: "full" },
    { daysAgo: 2, status: "CANCELLED", pay: "none" },
    { daysAgo: 3, status: "DELIVERED", pay: "full" },
    { daysAgo: 3, status: "DELIVERED", pay: "partial" },
    { daysAgo: 4, status: "DELIVERED", pay: "full" },
    { daysAgo: 4, status: "DISPATCHED", pay: "none" },
    { daysAgo: 5, status: "DELIVERED", pay: "full" },
    { daysAgo: 5, status: "CONFIRMED", pay: "partial" },
    { daysAgo: 6, status: "DELIVERED", pay: "full" },
    { daysAgo: 6, status: "DELIVERED", pay: "partial" },
    // older history
    { daysAgo: 9, status: "DELIVERED", pay: "full" },
    { daysAgo: 11, status: "DELIVERED", pay: "full" },
    { daysAgo: 14, status: "DELIVERED", pay: "partial" },
    { daysAgo: 16, status: "DELIVERED", pay: "full" },
    { daysAgo: 19, status: "CANCELLED", pay: "none" },
    { daysAgo: 21, status: "DELIVERED", pay: "full" },
    { daysAgo: 25, status: "DELIVERED", pay: "none" },
    { daysAgo: 28, status: "DELIVERED", pay: "full" },
];

async function wipe() {
    // child tables first
    await prisma.payment.deleteMany();
    await prisma.invoice.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.inventoryTransaction.deleteMany();
    await prisma.product.deleteMany();
    await prisma.customer.deleteMany();
    await prisma.employee.deleteMany();
    await prisma.user.deleteMany();
}

async function main() {
    console.log("Wiping existing data...");
    await wipe();

    // ---------- users + employees ----------
    const password = await bcrypt.hash(DEMO_PASSWORD, 10);
    const userDefs = [
        { email: "admin@opsflow.demo", role: "ADMIN" },
        { email: "manager@opsflow.demo", role: "MANAGER" },
        { email: "employee@opsflow.demo", role: "EMPLOYEE" },
        { email: "viewer@opsflow.demo", role: "VIEWER" },
    ];
    const users = [];
    for (const u of userDefs) users.push(await prisma.user.create({ data: { ...u, password } }));

    for (const [i, e] of EMPLOYEES.entries()) {
        await prisma.employee.create({
            data: {
                userId: users[i]?.id ?? null,
                firstName: e.first,
                lastName: e.last,
                email: `${e.first}.${e.last}@example.com`.toLowerCase(),
                phone: `+91 98765 4${String(3200 + i)}`,
                department: e.dept,
                designation: e.title,
                joiningDate: daysAgo(400 + i * 60),
                salary: e.salary,
                status: "ACTIVE",
            },
        });
    }

    // ---------- customers ----------
    const customers = [];
    for (const [i, c] of CUSTOMERS.entries()) {
        customers.push(
            await prisma.customer.create({
                data: {
                    name: c.name,
                    companyName: c.company,
                    email: `accounts${i + 1}@example.com`,
                    phone: `+91 98765 4${String(1100 + i)}`,
                    gstin: `27AAAAA${String(1000 + i)}A1Z5`, // obviously dummy
                    address: `${10 + i * 7}, Demo Industrial Area`,
                    city: c.city,
                    creditLimit: c.credit,
                    status: "ACTIVE",
                },
            })
        );
    }

    // ---------- products (stock set after sales are known) ----------
    const products = [];
    for (const p of PRODUCTS) {
        products.push(
            await prisma.product.create({
                data: {
                    name: p.name,
                    sku: p.sku,
                    category: p.category,
                    brand: p.brand,
                    unit: p.unit,
                    purchasePrice: p.buy,
                    sellingPrice: p.sell,
                    currentStock: 0,
                    minimumStock: p.min,
                    status: "ACTIVE",
                },
            })
        );
    }
    const sold = new Map<number, number>(); // productId -> units sold
    const soldDates: { productId: number; qty: number; at: Date; note: string }[] = [];

    // ---------- orders, invoices, payments ----------
    let orderSeq = 1000;
    let invoiceSeq = 2000;
    let paymentSeq = 3000;
    const todayStr = ymd(new Date());
    void todayStr;

    for (const plan of ORDER_PLAN) {
        const customer = pick(customers);
        const at = daysAgo(plan.daysAgo, plan.daysAgo === 0 ? 0 : between(0, 6));
        const lineCount = between(1, 3);
        const chosen = new Set<number>();
        const lines: { productId: number; quantity: number; unitPrice: number; total: number }[] = [];
        while (lines.length < lineCount) {
            const idx = Math.floor(rand() * PRODUCTS.length);
            if (chosen.has(idx)) continue;
            chosen.add(idx);
            const def = PRODUCTS[idx]!;
            const quantity = between(def.qty[0], def.qty[1], def.qty[2]);
            lines.push({
                productId: products[idx]!.id,
                quantity,
                unitPrice: def.sell,
                total: quantity * def.sell,
            });
        }
        const subtotal = lines.reduce((s, l) => s + l.total, 0);
        const discount = subtotal > 50000 && rand() > 0.5 ? Math.round(subtotal * 0.02) : 0;
        const total = subtotal - discount;

        const order = await prisma.order.create({
            data: {
                orderNumber: `ORD-${ymd(at)}-${++orderSeq}`,
                customerId: customer.id,
                status: plan.status,
                subtotal,
                discount,
                total,
                notes: "Sample order (demo data)",
                createdAt: at,
                updatedAt: at,
                items: { create: lines.map((l) => ({ ...l, createdAt: at })) },
            },
        });

        // Stock is only deducted once an order is CONFIRMED or beyond (as in the API).
        const confirmed = ["CONFIRMED", "DISPATCHED", "DELIVERED"].includes(plan.status);
        if (!confirmed) continue;

        for (const l of lines) {
            sold.set(l.productId, (sold.get(l.productId) ?? 0) + l.quantity);
            soldDates.push({ productId: l.productId, qty: l.quantity, at, note: `Sale for ${order.orderNumber}` });
        }

        // Invoice is created at confirmation.
        const invoiceAt = new Date(at.getTime() + 20 * 60 * 1000);
        const invoiceBase = {
            invoiceNumber: `INV-${ymd(invoiceAt)}-${++invoiceSeq}`,
            customerId: customer.id,
            orderId: order.id,
            subtotal,
            discount,
            tax: 0,
            total,
            dueDate: new Date(at.getTime() + 15 * DAY),
            createdAt: invoiceAt,
            updatedAt: invoiceAt,
        };

        let paid = 0;
        const payments: { amount: number; at: Date }[] = [];
        if (plan.pay === "full") {
            const first = Math.round(total * (rand() > 0.5 ? 0.6 : 1));
            payments.push({ amount: first, at: new Date(Math.min(now, invoiceAt.getTime() + between(1, 6) * 3600 * 1000)) });
            if (first < total) payments.push({ amount: total - first, at: new Date(Math.min(now, invoiceAt.getTime() + between(1, 5) * DAY)) });
        } else if (plan.pay === "partial") {
            payments.push({ amount: Math.round(total * (0.3 + rand() * 0.4)), at: new Date(Math.min(now, invoiceAt.getTime() + between(1, 12) * 3600 * 1000)) });
        }
        paid = payments.reduce((s, p) => s + p.amount, 0);
        const invoiceStatus = paid >= total ? "PAID" : paid > 0 ? "PARTIALLY_PAID" : "UNPAID";

        const invoice = await prisma.invoice.create({ data: { ...invoiceBase, status: invoiceStatus } });
        for (const p of payments) {
            await prisma.payment.create({
                data: {
                    paymentNumber: `PAY-${ymd(p.at)}-${++paymentSeq}`,
                    customerId: customer.id,
                    invoiceId: invoice.id,
                    amount: p.amount,
                    paymentMethod: pick(METHODS),
                    reference: `REF${between(100000, 999999)}`,
                    notes: "Sample payment (demo data)",
                    paymentDate: p.at,
                    createdAt: p.at,
                    updatedAt: p.at,
                },
            });
        }
    }

    // ---------- inventory: opening purchase so that final stock matches the plan ----------
    const openingAt = daysAgo(35);
    const restockAt = daysAgo(12);
    for (const [i, p] of products.entries()) {
        const def = PRODUCTS[i]!;
        const soldQty = sold.get(p.id) ?? 0;
        const damage = i === 3 ? 20 : 0; // one product has a small damage write-off
        const total = def.final + soldQty + damage;
        const restock = Math.round((total * 0.3) / 10) * 10;
        const opening = total - restock;

        await prisma.inventoryTransaction.create({
            data: { productId: p.id, type: "PURCHASE", quantity: opening, note: "Opening stock (sample data)", createdAt: openingAt },
        });
        if (restock > 0) {
            await prisma.inventoryTransaction.create({
                data: { productId: p.id, type: "PURCHASE", quantity: restock, note: "Supplier restock (sample data)", createdAt: restockAt },
            });
        }
        if (damage > 0) {
            await prisma.inventoryTransaction.create({
                data: { productId: p.id, type: "DAMAGE", quantity: -damage, note: "Damaged in handling (sample data)", createdAt: daysAgo(8) },
            });
        }
        await prisma.product.update({ where: { id: p.id }, data: { currentStock: def.final } });
    }
    for (const s of soldDates) {
        await prisma.inventoryTransaction.create({
            data: { productId: s.productId, type: "SALE", quantity: -s.qty, note: s.note, createdAt: s.at },
        });
    }

    // ---------- summary ----------
    const [orders, invoices, payments, low] = await Promise.all([
        prisma.order.count(),
        prisma.invoice.count(),
        prisma.payment.count(),
        prisma.product.count({ where: { currentStock: { lte: 10 } } }),
    ]);
    console.log(`Seeded: ${users.length} users, ${customers.length} customers, ${products.length} products, ${orders} orders, ${invoices} invoices, ${payments} payments, ${low} low-stock products.`);
    console.log(`Demo logins (password: ${DEMO_PASSWORD}): admin@opsflow.demo, manager@opsflow.demo, employee@opsflow.demo, viewer@opsflow.demo`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());