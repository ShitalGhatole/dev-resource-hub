import { NextRequest, NextResponse } from 'next/server';

interface RouteContext {
  params: Promise<{ id: string }>;
}

async function getRequestDetails(request: NextRequest, context: RouteContext) {
  const token = request.cookies.get('token')?.value;
  const { id } = await context.params;

  if (!token) {
    return null;
  }

  const apiUrl =
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:5000/api';

  return { token, url: `${apiUrl}/links/${id}` };
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const details = await getRequestDetails(request, context);

    if (!details) {
      return NextResponse.json(
        { message: 'Please log in to update a resource' },
        { status: 401 }
      );
    }

    const body = await request.json();

    const response = await fetch(details.url, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${details.token}`,
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { message: 'Unable to update resource' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const details = await getRequestDetails(request, context);

    if (!details) {
      return NextResponse.json(
        { message: 'Please log in to delete a resource' },
        { status: 401 }
      );
    }

    const response = await fetch(details.url, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${details.token}`,
      },
      cache: 'no-store',
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch {
    return NextResponse.json(
      { message: 'Unable to delete resource' },
      { status: 500 }
    );
  }
}
