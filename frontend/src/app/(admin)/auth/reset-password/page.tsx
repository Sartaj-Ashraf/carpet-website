"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { customFetch } from "@/utils/customFetch";

const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

function ResetPasswordContent() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isValidating, setIsValidating] = useState(true);
  const [isValidToken, setIsValidToken] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
  });

  useEffect(() => {
    const validateToken = async () => {
      if (!token || !email) {
        setIsValidToken(false);
        setError("Invalid reset link. Please request a new password reset.");
        setIsValidating(false);
        return;
      }

      try {
        const response = await customFetch.get(
          `/auth/validate-reset-token?token=${token}&email=${email}`
        );
        setIsValidToken(response.data.success);
        if (!response.data.success) {
          setError(response.data.message || "Invalid or expired reset link.");
        }
      } catch {
        setIsValidToken(false);
        setError("Error validating reset link. Please try again.");
      } finally {
        setIsValidating(false);
      }
    };

    validateToken();
  }, [token, email]);

  const onSubmit = async (data: ResetPasswordForm) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await customFetch.post("/auth/reset-password", {
        token,
        email,
        newPassword: data.newPassword,
      });

      if (response.data.success) {
        setIsSuccess(true);
        setTimeout(() => {
          router.push("/auth/login");
        }, 3000);
      } else {
        setError(
          response.data.message || "Failed to reset password. Please try again."
        );
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isValidating) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-4">
        <Card className="w-full max-w-md border border-black bg-white">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 animate-spin text-black mb-4" />
            <p className="text-black">Validating reset link...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isValidToken) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-4">
        <Card className="w-full max-w-md border border-black bg-white">
          <CardHeader className="text-center pb-8">
            <div className="mx-auto w-16 h-16 border border-black rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-black" />
            </div>
            <CardTitle className="text-2xl font-bold text-black">
              Invalid Reset Link
            </CardTitle>
            <CardDescription className="text-gray-800">{error}</CardDescription>
          </CardHeader>
          <CardFooter className="flex flex-col space-y-3">
            <Link href="/auth/forgot-password">
              <Button className="w-full bg-primary text-white hover:bg-gray-800">
                Request New Reset Link
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                variant="outline"
                className="w-full border-black text-black"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Login
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4">
      <div className="w-full max-w-md">
        <Card className="border border-black bg-white">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="mx-auto w-16 h-16 border border-black rounded-full flex items-center justify-center">
              {isSuccess ? (
                <CheckCircle className="w-8 h-8 text-black" />
              ) : (
                <Lock className="w-8 h-8 text-black" />
              )}
            </div>
            <div>
              <CardTitle className="text-2xl font-bold text-black">
                {isSuccess
                  ? "Password Reset Successful!"
                  : "Create New Password"}
              </CardTitle>
              <CardDescription className="text-gray-800 mt-2">
                {isSuccess
                  ? "Your password has been updated successfully"
                  : "Enter your new password below"}
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {!isSuccess ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="newPassword"
                    className="text-sm font-medium text-black"
                  >
                    New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      disabled={isLoading}
                      className="h-11 pr-10 border-black focus:border-black focus:ring-0"
                      {...register("newPassword")}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-black" />
                      ) : (
                        <Eye className="h-4 w-4 text-black" />
                      )}
                    </Button>
                  </div>
                  {errors.newPassword && (
                    <p className="text-sm text-black flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.newPassword.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="confirmPassword"
                    className="text-sm font-medium text-black"
                  >
                    Confirm New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm new password"
                      disabled={isLoading}
                      className="h-11 pr-10 border-black focus:border-black focus:ring-0"
                      {...register("confirmPassword")}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      disabled={isLoading}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-black" />
                      ) : (
                        <Eye className="h-4 w-4 text-black" />
                      )}
                    </Button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-sm text-black flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                {error && (
                  <Alert className="border border-black bg-white text-black">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-11 bg-primary/90 hover:bg-primary text-white "
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Resetting Password...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="mr-2 h-4 w-4" />
                      Reset Password
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <div className="text-center space-y-4">
                <Alert className="border border-black bg-white text-black">
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    Your password has been successfully reset! You can now log
                    in with your new password.
                  </AlertDescription>
                </Alert>

                <div className="border border-black rounded-lg p-4 text-sm text-black">
                  <p className="mb-2">
                    <strong>Security Tips:</strong>
                  </p>
                  <ul className="text-left space-y-1 list-disc list-inside">
                    <li>Use a unique password for each account</li>
                    <li>Consider using a password manager</li>
                    <li>Enable two-factor authentication when available</li>
                  </ul>
                </div>

                <div className="text-sm text-gray-800">
                  Redirecting to login page in 3 seconds...
                </div>

                <Link href="/auth/login">
                  <Button className="w-full bg-black text-white hover:bg-gray-800">
                    Go to Login Now
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>

          {!isSuccess && (
            <CardFooter className="flex flex-col space-y-3 pt-6 border-t border-black">
              <Link
                href="/auth/login"
                className="flex items-center justify-center w-full text-sm text-blue-900 hover:underline"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Login
              </Link>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}

// ✅ Wrap in Suspense
export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <Loader2 className="h-10 w-10 animate-spin text-black" />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
