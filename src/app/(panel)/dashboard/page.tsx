import getSession from "@/lib/getSession"
import { redirect } from "next/navigation"

export default async function Dashboard() {
    const session = await getSession()

    if (!session) {
        redirect("/")
    }

    // console.log(session?.user?.phone)

    return (
        <div>
            <div className="w-full h-600px bg-gray-200 mb-10">

                asds
            </div>

            <div className="w-full h-600px bg-gray-500"></div>

            <div className="w-full h-600px bg-gray-300"></div>
        </div>
    )
}