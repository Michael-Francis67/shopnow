// app/orders/page.tsx
"use client";

const dummyOrders = [
    {
        id: "ORD12345",
        status: "Paid",
        total: 120.5,
        items: [
            {name: "Laptop", quantity: 1, price: 1000},
            {name: "Mouse", quantity: 2, price: 20},
        ],
    },
    {
        id: "ORD67890",
        status: "Shipped",
        total: 45.0,
        items: [{name: "Headphones", quantity: 1, price: 45}],
    },
];

export default function OrdersPage() {
    return (
        <main className="p-8 max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">My Orders</h1>

            {dummyOrders.length === 0 && <p className="text-gray-600">You have no orders yet.</p>}

            <ul className="space-y-4">
                {dummyOrders.map((order) => (
                    <li key={order.id} className="p-4 border rounded-lg shadow-sm bg-white">
                        <p className="font-semibold">Order ID: {order.id}</p>
                        <p className="text-sm">Status: {order.status}</p>
                        <p className="text-sm">Total: ${order.total}</p>

                        <div className="mt-2">
                            <h3 className="font-medium">Items:</h3>
                            <ul className="list-disc ml-5 text-sm">
                                {order.items.map((item, idx) => (
                                    <li key={idx}>
                                        {item.name} × {item.quantity} — ${item.price}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </li>
                ))}
            </ul>
        </main>
    );
}
