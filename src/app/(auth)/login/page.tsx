import { LoginForm } from "@/components/auth/login-form";
import { Card, CardContent } from "@/components/ui/card";

export default function LoginPage() {
    return (
        <Card className="w-full max-w-lg">
            <CardContent className="p-8">
                <LoginForm />
            </CardContent>
        </Card>
    )
}
