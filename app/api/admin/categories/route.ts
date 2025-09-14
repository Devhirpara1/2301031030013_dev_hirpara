import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  try {
    console.log("Fetching categories");
    const supabase = await createClient();

    let { data: categories, error } = await supabase
      .from("categories")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Supabase categories error:", error);
      // If table doesn't exist or other error, return default categories
      const defaultCategories = [
        { id: '1', name: 'Electronics', created_at: new Date().toISOString() },
        { id: '2', name: 'Clothing', created_at: new Date().toISOString() },
        { id: '3', name: 'Home & Garden', created_at: new Date().toISOString() },
        { id: '4', name: 'Sports & Outdoors', created_at: new Date().toISOString() },
        { id: '5', name: 'Books', created_at: new Date().toISOString() },
        { id: '6', name: 'Toys & Games', created_at: new Date().toISOString() },
        { id: '7', name: 'Health & Beauty', created_at: new Date().toISOString() },
        { id: '8', name: 'Automotive', created_at: new Date().toISOString() },
        { id: '9', name: 'Food & Beverages', created_at: new Date().toISOString() },
        { id: '10', name: 'Other', created_at: new Date().toISOString() }
      ];
      console.log("Returning default categories due to error");
      return NextResponse.json({ categories: defaultCategories });
    }

    // If no categories exist, seed default ones
    if (!categories || categories.length === 0) {
      console.log("No categories found, seeding default categories");
      const defaultCategories = [
        'Electronics',
        'Clothing',
        'Home & Garden',
        'Sports & Outdoors',
        'Books',
        'Toys & Games',
        'Health & Beauty',
        'Automotive',
        'Food & Beverages',
        'Other'
      ];

      const { data: inserted, error: insertError } = await supabase
        .from("categories")
        .insert(defaultCategories.map(name => ({ name })))
        .select();

      if (insertError) {
        console.error("Error seeding categories:", insertError);
        // If seeding fails, return default
        const defaultCats = defaultCategories.map((name, index) => ({
          id: (index + 1).toString(),
          name,
          created_at: new Date().toISOString()
        }));
        return NextResponse.json({ categories: defaultCats });
      } else {
        categories = inserted || [];
        console.log("Seeded categories:", categories);
      }
    }

    console.log("Fetched categories:", categories);
    return NextResponse.json({ categories });
  } catch (error) {
    console.error("Admin categories API error:", error);
    // Return default categories on any error
    const defaultCategories = [
      { id: '1', name: 'Electronics', created_at: new Date().toISOString() },
      { id: '2', name: 'Clothing', created_at: new Date().toISOString() },
      { id: '3', name: 'Home & Garden', created_at: new Date().toISOString() },
      { id: '4', name: 'Sports & Outdoors', created_at: new Date().toISOString() },
      { id: '5', name: 'Books', created_at: new Date().toISOString() },
      { id: '6', name: 'Toys & Games', created_at: new Date().toISOString() },
      { id: '7', name: 'Health & Beauty', created_at: new Date().toISOString() },
      { id: '8', name: 'Automotive', created_at: new Date().toISOString() },
      { id: '9', name: 'Food & Beverages', created_at: new Date().toISOString() },
      { id: '10', name: 'Other', created_at: new Date().toISOString() }
    ];
    return NextResponse.json({ categories: defaultCategories });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: "Missing required field: name" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data: category, error } = await supabase
      .from("categories")
      .insert({ name })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ category });
  } catch (error) {
    console.error("Admin categories API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
