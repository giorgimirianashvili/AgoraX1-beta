import { NextRequest, NextResponse } from "next/server";
import { ProductDto } from "@/shared/dto0.dto";

// Mock product data with images

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const idParam = searchParams.get("id");
  // console.log(idParam)
  // const id = idParam ? parseInt(idParam) : null;

  //! I should add try catch for this:
  const products0: ProductDto[] = await fetch("http://localhost:3000/products")
    .then((res) => res.json())
    .then((data) => {
      console.log("data 1", Object.entries(data));
      return data.products;
    })
    .catch((err) => {
      console.log("err", err);
      return null;
    });

  console.log("product3", products0[0]);

  // console.log('products01', products0)

  if (!products0) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }

  if (!idParam) {
    return NextResponse.json(products0);
  }
  // console.log('id',parseInt(idParam));

  const product: ProductDto | undefined = products0.find(
    (p) => p.id === idParam,
  );

  if (product === undefined) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  console.log("product02", product);
  return NextResponse.json(JSON.parse(JSON.stringify(product)));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, owner, dimensions, brand, color, weight, quantity } = body;
    if (!name || !description || !price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }
    const newProduct = {
      name,
      description,
      price: price as number,
      owner: 'f15108cc2919a6dd08f184d5876deda67af5c0ecc581a5ecf4b1bb0215b7f16d',
      dimensions,
      quantity: 1,
      images: ['ahhh', 'aheeee', 'oheee', 'aheeeeeee'],
      color,
      weight,
      brand,
      createdAt: new Date().toISOString(),
    };

    console.log(newProduct);

    const res0 = await fetch("http://localhost:3000/products", {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProduct),
    });
    const data0 = await res0.json();
    console.log("data0", data0);
    // In a real app, you would save to a database. Here, we just push to the mock array.
    return NextResponse.json(newProduct, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid JSON or server error" },
      { status: 400 },
    );
  }
}
