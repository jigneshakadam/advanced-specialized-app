// Example Vercel serverless function. Deploy the project with Vercel and this
// endpoint will be available at /api/hello.
export default function handler(_request: unknown, response: { status: (code: number) => { json: (body: unknown) => void } }) {
  response.status(200).json({ ok: true, message: 'TaskFlow Pro serverless function is running.' })
}
