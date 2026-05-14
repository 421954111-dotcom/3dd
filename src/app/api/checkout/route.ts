// Simple API route for creating checkout sessions
// In production, this would integrate with Stripe

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, shippingInfo, email } = body;

    // Calculate totals
    const subtotal = items.reduce(
      (sum: number, item: { price: number; quantity: number }) =>
        sum + item.price * item.quantity,
      0
    );
    const shipping = subtotal >= 50 ? 0 : 9.99;
    const total = subtotal + shipping;

    // Generate order ID
    const orderId = `PC-${Date.now().toString(36).toUpperCase()}`;

    // In production, create Stripe checkout session here
    // const session = await stripe.checkout.sessions.create({...});

    return Response.json({
      success: true,
      orderId,
      total,
      subtotal,
      shipping,
      message: 'Order created successfully (demo mode)',
      // In production: { sessionId: session.id, url: session.url }
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}