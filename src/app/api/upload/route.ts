// API route for file upload and pricing calculation

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const material = formData.get('material') as string;
    const infill = parseInt(formData.get('infill') as string) || 20;
    const quantity = parseInt(formData.get('quantity') as string) || 1;

    if (!file) {
      return Response.json(
        { success: false, error: 'No file uploaded' },
        { status: 400 }
      );
    }

    // Validate file type
    const validExtensions = ['.stl', '.obj', '.3mf', '.step', '.stp'];
    const ext = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
    if (!validExtensions.includes(ext)) {
      return Response.json(
        { success: false, error: 'Invalid file format' },
        { status: 400 }
      );
    }

    // Material pricing (per cm³)
    const materialPrices: Record<string, number> = {
      pla: 0.05,
      abs: 0.06,
      resin: 0.12,
      tpu: 0.08,
    };

    const pricePerCm3 = materialPrices[material] || 0.05;

    // Estimate volume based on file size (rough approximation)
    // In production, this would parse the 3D file and calculate actual volume
    const estimatedVolume = (file.size / 1024) * 0.5; // cm³
    const volumeCost = estimatedVolume * pricePerCm3;
    const basePrice = Math.max(9.99, volumeCost);
    const totalPrice = basePrice * quantity;

    // In production, save file to S3 and return URL
    const fileUrl = `/uploads/${Date.now()}-${file.name}`;

    return Response.json({
      success: true,
      fileUrl,
      originalName: file.name,
      fileSize: file.size,
      estimatedVolume: estimatedVolume.toFixed(2),
      priceBreakdown: {
        volumeCost: volumeCost.toFixed(2),
        basePrice: basePrice.toFixed(2),
        quantity,
        total: totalPrice.toFixed(2),
      },
      material,
      infill,
    });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Upload failed' },
      { status: 500 }
    );
  }
}