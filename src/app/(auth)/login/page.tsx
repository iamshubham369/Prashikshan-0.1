
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { RoleSelection } from "@/components/shared/role-selection";

export default function LoginPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Select Your Role</CardTitle>
        <CardDescription>
          Choose your role to proceed to the correct dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RoleSelection />
      </CardContent>
      <CardFooter>
      </CardFooter>
    </Card>
  )
}

    