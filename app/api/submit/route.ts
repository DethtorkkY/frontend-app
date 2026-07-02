export async function POST(req: Request) {
  const formData = await req.formData();

  console.log(formData.get("event-name"));
  console.log(formData.get("event-type"));

  return Response.json({
    success: true,
    message: "Форма получена"
  });
}