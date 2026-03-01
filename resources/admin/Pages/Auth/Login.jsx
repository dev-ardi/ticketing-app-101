import React from "react";
import { Head, useForm } from "@inertiajs/react";
import { Eye, EyeOff, Loader2, ShieldCheck, Fingerprint } from "lucide-react";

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
    <>
      <Head title="Admin Authentication" />

      {/* Kontainer Utama: Full screen split layout */}
      <div className="container relative min-h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
        
        {/* KIRI: Branding Panel (Disembunyikan di Mobile, Muncul di Layar Besar) */}
        <div className="relative hidden h-full flex-col bg-slate-950 p-10 text-white lg:flex">
          {/* Efek Gradient/Pattern Background */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-950 to-slate-950" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          
          {/* Logo / Header */}
          <div className="relative z-20 flex items-center gap-2 text-lg font-bold tracking-wider">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm">
              <ShieldCheck className="h-6 w-6 text-white" />
            </div>
            Ticketing<span className="font-light text-slate-400">CMS</span>
          </div>

          {/* Copywriting Area */}
          <div className="relative z-20 mt-auto pb-12">
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight leading-[1.1]">
                Kendali penuh atas <br />
                <span className="text-slate-400">event & operasional.</span>
              </h1>
              <p className="max-w-md text-base text-slate-400 leading-relaxed">
                Sistem manajemen terpusat untuk mengontrol inventaris tiket, mengawasi transaksi, dan memantau analitik event secara real-time.
              </p>
            </div>

            {/* Status Indicator */}
            <div className="mt-10 flex items-center gap-3 w-fit rounded-full border border-slate-800 bg-slate-900/50 px-4 py-2 text-sm font-medium text-slate-300 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Secure Admin Connection
            </div>
          </div>
        </div>

        {/* KANAN: Login Form */}
        <div className="flex items-center justify-center p-6 sm:p-12 h-full bg-slate-50/50 dark:bg-background">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[420px]">
            
            <Card className="border-0 shadow-none bg-transparent lg:shadow-2xl lg:border lg:border-slate-100 lg:bg-white lg:p-4 rounded-2xl sm:border-0 sm:shadow-none sm:bg-transparent">
              <CardHeader className="space-y-3 pb-6 text-center lg:text-left">
                {/* Ikon Mobile (Hanya muncul jika di HP) */}
                <div className="flex justify-center lg:hidden mb-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg">
                    <ShieldCheck className="h-7 w-7" />
                  </div>
                </div>
                
                <CardTitle className="text-2xl font-bold tracking-tight text-slate-950">
                  Welcome back
                </CardTitle>
                <CardDescription className="text-base text-slate-500">
                  Masukkan kredensial admin Anda untuk mengakses panel.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {hasErrors && (
                  <Alert variant="destructive" className="border-red-200 bg-red-50 text-red-800">
                    <AlertTitle className="font-semibold">Akses Ditolak</AlertTitle>
                    <AlertDescription>
                      Periksa kembali email dan password, atau pastikan Anda memiliki otoritas admin.
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={submit} className="space-y-5">
                  {/* Email Input */}
                  <div className="space-y-2.5">
                    <Label htmlFor="email" className="text-slate-700 font-medium">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      inputMode="email"
                      autoComplete="username"
                      placeholder="admin@ticketing.test"
                      value={data.email}
                      onChange={(e) => setData("email", e.target.value)}
                      className={`h-11 transition-all duration-200 ${errors.email ? "border-red-500 focus-visible:ring-red-200" : "bg-slate-50 focus-visible:bg-white"}`}
                      autoFocus
                    />
                    {errors.email && (
                      <p className="text-sm font-medium text-red-500 mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* Password Input */}
                  <div className="space-y-2.5">
                    <Label htmlFor="password" className="text-slate-700 font-medium">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="current-password"
                        placeholder="••••••••"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        className={`h-11 pr-10 transition-all duration-200 ${errors.password ? "border-red-500 focus-visible:ring-red-200" : "bg-slate-50 focus-visible:bg-white"}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-slate-600 transition-colors"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        tabIndex={-1}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-sm font-medium text-red-500 mt-1">{errors.password}</p>
                    )}
                  </div>

                  {/* Remember Me */}
                  <div className="flex items-center justify-between pt-1 pb-2">
                    <label className="flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer group">
                      <Checkbox
                        checked={data.remember}
                        onCheckedChange={(v) => setData("remember", Boolean(v))}
                        className="data-[state=checked]:bg-slate-900 data-[state=checked]:border-slate-900"
                      />
                      <span className="group-hover:text-slate-900 transition-colors">Remember me</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full h-11 bg-slate-950 hover:bg-slate-800 text-white transition-all duration-200 shadow-md hover:shadow-lg"
                    disabled={processing}
                  >
                    {processing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Verifikasi Kredensial...
                      </>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Fingerprint className="h-4 w-4" />
                        <span>Masuk ke Dashboard</span>
                      </div>
                    )}
                  </Button>

                  <p className="text-center text-xs text-slate-500 pt-4">
                    Protected by Ticketing System Security.
                  </p>
                </form>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </div>
    </>
  );
}