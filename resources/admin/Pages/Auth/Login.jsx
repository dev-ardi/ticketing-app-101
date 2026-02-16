import React from "react";
import { Head, useForm } from "@inertiajs/react";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Login() {
  const { data, setData, post, processing, errors, hasErrors } = useForm({
    email: "",
    password: "",
    remember: false,
  });

  const [showPassword, setShowPassword] = React.useState(false);

  const submit = (e) => {
    e.preventDefault();
    post("/auth/admin/login", {
      preserveScroll: true,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Head title="Admin Login" />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6">
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2">
          {/* Left: simple brand panel */}
          <div className="lg:flex flex-col justify-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-muted-foreground">
                <ShieldCheck className="h-4 w-4" />
                Admin Area
              </div>

              <h1 className="text-3xl font-semibold tracking-tight pt-2">
                Kelola event & tiket dengan lebih rapi.
              </h1>

              <p className="text-muted-foreground leading-relaxed">
                Masuk ke CMS untuk membuat event, mengatur tipe tiket (VIP/Regular),
                dan mengelola publikasi.
              </p>

              <div className="mt-6 flex items-center gap-3 text-sm text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-green-500" />
                Login aman via akun admin
              </div>
            </div>
          </div>

          {/* Right: login card */}
          <div className="flex items-center justify-center">
            <Card className="w-full max-w-md shadow-sm">
              <CardHeader className="space-y-2">
                <CardTitle className="text-xl">Masuk Admin</CardTitle>
                <CardDescription>
                  Gunakan email dan password admin untuk mengakses CMS.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-5">
                {hasErrors && (
                  <Alert variant="destructive">
                    <AlertTitle>Login gagal</AlertTitle>
                    <AlertDescription>
                      Periksa kembali email/password atau pastikan akun kamu memiliki role admin.
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={submit} className="space-y-4">
                  <div className="space-y-2 mb-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      inputMode="email"
                      autoComplete="username"
                      placeholder="admin@ticketing.test"
                      value={data.email}
                      onChange={(e) => setData("email", e.target.value)}
                      className={errors.email ? "border-destructive focus-visible:ring-destructive/30" : ""}
                      autoFocus
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2 mb-4">
                    <Label htmlFor="password">Password</Label>

                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="••••••••"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        className={
                          "pr-10 " +
                          (errors.password ? "border-destructive focus-visible:ring-destructive/30" : "")
                        }
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute inset-y-0 right-0 flex items-center px-3 pt-2 text-muted-foreground hover:text-foreground"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        tabIndex={-1}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>

                    {errors.password && (
                      <p className="text-sm text-destructive">{errors.password}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <label className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Checkbox
                        checked={data.remember}
                        onCheckedChange={(v) => setData("remember", Boolean(v))}
                      />
                      Remember me
                    </label>

                    <span className="text-xs text-muted-foreground">
                      {/* placeholder untuk future: forgot password admin */}
                      {/* nanti bisa jadi link */}
                    </span>
                  </div>

                  <Button
                    type="submit"
                    className="w-full"
                    size="lg"
                    disabled={processing}
                  >
                    {processing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Masuk...
                      </>
                    ) : (
                      "Masuk ke CMS"
                    )}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    Dengan login, kamu menyetujui kebijakan akses admin.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
