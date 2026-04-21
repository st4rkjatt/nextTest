import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";


export default async function Dashboard() {
  const session = await getServerSession(authOptions);
console.log("SESSION:===>", session);
  if (!session) {
    return <div>Not Authenticated</div>;
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Role: {session.user.role}</p>
    </div>
  );
}