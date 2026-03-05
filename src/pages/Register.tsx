import { useState, useEffect } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { competitions, workshops, cities } from "@/data/events";
import { CheckCircle, AlertCircle } from "lucide-react";
import { useRegistration } from "@/contexts/RegistrationContext";

const allEvents = [
  ...competitions.map((c) => ({
    id: c.id,
    label: `${c.title} - ${c.city} (${c.grades}) - Rs.${c.price}`,
    type: "competition",
    price: c.price,
  })),
  ...workshops.map((w) => ({
    id: w.id,
    label: `${w.title} - ${w.city} (${w.grades}) - Rs.${w.price}`,
    type: "workshop",
    price: w.price,
  })),
];

const Register = () => {
  const [params] = useSearchParams();
  const preselected = params.get("event") || "";
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user, register, isRegistered } = useRegistration();

  const [form, setForm] = useState({
    studentName: "",
    grade: "",
    school: "",
    parentName: "",
    phone: "",
    email: "",
    city: "",
    event: preselected,
    paymentMethod: "",
    transactionRef: "",
  });
  const [confirmInterest, setConfirmInterest] = useState(false);
  const [confirmReading, setConfirmReading] = useState(false);

  const selectedEvent = allEvents.find((e) => e.id === form.event);

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        studentName: user.name,
        grade: user.grade,
        school: user.school || "",
        email: user.email,
        phone: user.parentContact || "",
      }));
    }
  }, [user]);

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const processPayment = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));

    return {
      status: "completed" as const,
      paymentId: `pay_${Date.now()}`,
      paymentMethod: form.paymentMethod as "card" | "upi" | "netbanking",
      transactionRef: form.transactionRef.trim(),
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!form.studentName || !form.grade) {
      setError("Please enter student name and grade.");
      setIsLoading(false);
      return;
    }

    if (!confirmInterest || !confirmReading) {
      setError("Please confirm eligibility requirements.");
      setIsLoading(false);
      return;
    }

    if (!selectedEvent) {
      setError("Please select an event.");
      setIsLoading(false);
      return;
    }

    if (!form.paymentMethod) {
      setError("Please select a payment method.");
      setIsLoading(false);
      return;
    }

    if (!form.transactionRef || form.transactionRef.trim().length < 6) {
      setError("Please enter a valid payment reference (minimum 6 characters).");
      setIsLoading(false);
      return;
    }

    try {
      const paymentResult = await processPayment();

      const comp = competitions.find((c) => c.id === form.event);
      const workshop = workshops.find((w) => w.id === form.event);

      if (comp) {
        const gradeNum = parseInt(form.grade, 10);
        if (comp.slug.includes("spell-bee") && (gradeNum < 1 || gradeNum > 7)) {
          setError("Spell Bee is for Grades 1-7. Please select an appropriate grade.");
          setIsLoading(false);
          return;
        }

        if (isRegistered(comp.id)) {
          setError("You are already registered for this competition!");
          setIsLoading(false);
          return;
        }

        await register(comp, {
          studentName: form.studentName,
          grade: form.grade,
          school: form.school,
          parentName: form.parentName,
          phone: form.phone,
          email: form.email,
          city: form.city,
          payment: paymentResult,
        });
      } else if (workshop) {
        if (isRegistered(workshop.id)) {
          setError("You are already registered for this workshop!");
          setIsLoading(false);
          return;
        }

        await register(workshop, {
          studentName: form.studentName,
          grade: form.grade,
          school: form.school,
          parentName: form.parentName,
          phone: form.phone,
          email: form.email,
          city: form.city,
          payment: paymentResult,
        });
      }

      setSubmitted(true);
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Registration failed. Please try again.";
      setError(errorMessage);
      console.error("Registration error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-orange-50 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container max-w-md text-center"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="mb-2 text-3xl font-black text-slate-900">Registration Successful!</h1>
          <p className="mb-8 text-slate-600 text-lg">
            Payment successful and registration confirmed. Redirecting to your dashboard...
          </p>
          <Button asChild className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold rounded-lg w-full">
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
        </motion.div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-gradient-to-r from-purple-600 to-orange-600 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container text-center"
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Register for an Event</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Select an event, complete payment, and confirm registration
          </p>
        </motion.div>
      </section>

      <section className="py-16 bg-gradient-to-br from-white via-purple-50/30 to-orange-50/30">
        <div className="container max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl bg-white/80 backdrop-blur-sm border border-purple-200/20 overflow-hidden"
          >
            <div className="p-8 border-b border-purple-100/20">
              <h2 className="text-2xl font-bold text-slate-900">Event Registration</h2>
              <p className="text-slate-600 text-sm mt-1">Complete your registration to secure your spot</p>
            </div>

            <div className="p-8">
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex gap-3"
                >
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700 font-medium">{error}</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="rounded-lg bg-purple-50 p-4 border border-purple-200">
                  <p className="text-sm text-purple-900 font-medium">
                    <strong>Account Information:</strong> Your profile details (name, email, grade) are
                    automatically populated. You can update your school, contact number, and city below.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="studentName">Student Name</Label>
                    <Input id="studentName" disabled value={form.studentName} />
                    <p className="text-xs text-muted-foreground">From your profile</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade</Label>
                    <Input id="grade" disabled value={form.grade ? `Grade ${form.grade}` : ""} />
                    <p className="text-xs text-muted-foreground">From your profile</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" disabled value={form.email} />
                  <p className="text-xs text-muted-foreground">From your profile</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="school">School Name</Label>
                  <Input id="school" value={form.school} onChange={(e) => update("school", e.target.value)} />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="parentName">Parent/Guardian Name</Label>
                    <Input id="parentName" value={form.parentName} onChange={(e) => update("parentName", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Contact Number</Label>
                    <Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Select value={form.city} onValueChange={(v) => update("city", v)}>
                    <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
                    <SelectContent>
                      {cities.filter((c) => c !== "All Cities").map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="event">Select Event</Label>
                  <Select value={form.event} onValueChange={(v) => update("event", v)}>
                    <SelectTrigger><SelectValue placeholder="Choose an event" /></SelectTrigger>
                    <SelectContent>
                      {allEvents.map((e) => (
                        <SelectItem key={e.id} value={e.id}>{e.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedEvent && (
                  <div className="rounded-lg bg-emerald-50 p-4 border border-emerald-200">
                    <p className="text-sm text-emerald-900 font-medium">
                      <strong>Event Fee:</strong> Rs.{selectedEvent.price}
                    </p>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="paymentMethod">Payment Method</Label>
                    <Select value={form.paymentMethod} onValueChange={(v) => update("paymentMethod", v)}>
                      <SelectTrigger id="paymentMethod"><SelectValue placeholder="Select method" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="upi">UPI</SelectItem>
                        <SelectItem value="card">Card</SelectItem>
                        <SelectItem value="netbanking">Net Banking</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transactionRef">Transaction Reference</Label>
                    <Input
                      id="transactionRef"
                      value={form.transactionRef}
                      onChange={(e) => update("transactionRef", e.target.value)}
                      placeholder="UPI ref / card txn id"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={confirmInterest} onChange={(e) => setConfirmInterest(e.target.checked)} />
                    <span className="text-sm">I confirm my child is interested in this event</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={confirmReading} onChange={(e) => setConfirmReading(e.target.checked)} />
                    <span className="text-sm">I confirm my child meets the eligibility criteria</span>
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-semibold rounded-lg h-11"
                  disabled={isLoading}
                >
                  {isLoading
                    ? "Processing Payment..."
                    : selectedEvent
                      ? `Pay Rs.${selectedEvent.price} & Register`
                      : "Complete Registration"}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Register;
