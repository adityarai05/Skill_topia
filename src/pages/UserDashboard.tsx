import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRegistration } from "@/contexts/RegistrationContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Edit2, Save, X, Calendar, Clock, Users, AlertCircle as AlertIcon } from "lucide-react";

const UserDashboard: React.FC = () => {
  const { user, registrations, updateProfile } = useRegistration();
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [editData, setEditData] = useState(
    user ? {
      name: user.name,
      grade: user.grade,
      school: user.school || "",
      parentContact: user.parentContact || "",
    } : {
      name: "",
      grade: "5",
      school: "",
      parentContact: "",
    }
  );

  if (!user) {
    return (
      <section className="py-24">
        <div className="container max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-2xl bg-red-50 border border-red-200"
          >
            <AlertIcon className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <h1 className="text-2xl font-bold text-red-900">Access Denied</h1>
            <p className="text-red-700 mt-2">Please log in to view your dashboard.</p>
          </motion.div>
        </div>
      </section>
    );
  }

  const handleSaveProfile = async () => {
    try {
      setError(null);
      setSuccess(null);
      setLoading(true);

      if (!editData.name.trim()) {
        throw new Error("Full name is required");
      }

      await updateProfile({
        name: editData.name,
        grade: editData.grade,
        school: editData.school,
        parentContact: editData.parentContact,
      });

      setSuccess("Profile updated successfully!");
      setIsEditingProfile(false);
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const daysRemaining = (dateStr: string) => {
    try {
      const diff = new Date(dateStr).getTime() - new Date().getTime();
      return Math.ceil(diff / (1000 * 60 * 60 * 24));
    } catch {
      return 0;
    }
  };

  const fade = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }),
  };

  const formatCurrency = (amount: number) => `Rs.${amount ?? 0}`;
  const totalSpent =
    user.appliedCompetitions.reduce((sum, comp) => sum + (comp.amountPaid || 0), 0) +
    user.appliedWorkshops.reduce((sum, ws) => sum + (ws.amountPaid || 0), 0);

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-r from-purple-600 via-purple-500 to-orange-500 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5" />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-3xl md:text-5xl font-black text-white mb-2">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-lg text-white/90">Manage your profile and track your events</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-gradient-to-b from-purple-50 to-white">
        <div className="container max-w-6xl">
          {/* Alerts */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex gap-3"
            >
              <AlertIcon className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-red-900">Error</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </motion.div>
          )}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 flex gap-3"
            >
              <AlertIcon className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">Success</p>
                <p className="text-sm text-green-700">{success}</p>
              </div>
            </motion.div>
          )}

          {/* Profile Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={0}
            className="mb-8"
          >
            <div className="glass-card rounded-2xl bg-white p-8 border border-purple-200/20">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">Profile</h2>
                  <p className="text-slate-600 mt-1">Manage your personal information</p>
                </div>
                {!isEditingProfile && (
                  <Button
                    onClick={() => setIsEditingProfile(true)}
                    className="bg-gradient-to-r from-purple-600 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg"
                  >
                    <Edit2 className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                )}
              </div>

              {isEditingProfile ? (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="edit-name" className="font-semibold text-slate-900">Full Name</Label>
                    <Input
                      id="edit-name"
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                      className="rounded-lg border-slate-200 focus:ring-purple-500"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="edit-email" className="font-semibold text-slate-900">Email Address</Label>
                    <Input
                      id="edit-email"
                      value={user.email}
                      disabled
                      className="bg-slate-50 border-slate-200 rounded-lg text-slate-600"
                    />
                    <p className="text-xs text-slate-500">Email cannot be changed</p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="edit-grade" className="font-semibold text-slate-900">Grade</Label>
                      <Select value={editData.grade} onValueChange={(value) =>
                        setEditData({ ...editData, grade: value })
                      }>
                        <SelectTrigger id="edit-grade" className="rounded-lg border-slate-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                            <SelectItem key={g} value={String(g)}>
                              Grade {g}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edit-school" className="font-semibold text-slate-900">School Name</Label>
                      <Input
                        id="edit-school"
                        value={editData.school}
                        onChange={(e) =>
                          setEditData({ ...editData, school: e.target.value })
                        }
                        placeholder="Enter school name"
                        className="rounded-lg border-slate-200 focus:ring-purple-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="edit-contact" className="font-semibold text-slate-900">Parent Contact</Label>
                      <Input
                        id="edit-contact"
                        value={editData.parentContact}
                        onChange={(e) =>
                          setEditData({ ...editData, parentContact: e.target.value })
                        }
                        placeholder="Parent/Guardian phone number"
                        className="rounded-lg border-slate-200 focus:ring-purple-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-6 border-t border-slate-200">
                    <Button
                      onClick={handleSaveProfile}
                      disabled={loading}
                      className="bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-lg hover:shadow-lg"
                    >
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Saving...
                        </span>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                    <Button
                      onClick={() => setIsEditingProfile(false)}
                      variant="outline"
                      className="border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg font-semibold"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-4 rounded-lg bg-slate-50">
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Full Name</p>
                    <p className="text-lg font-bold text-slate-900 mt-1">{user.name}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50">
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Email</p>
                    <p className="text-lg font-bold text-slate-900 mt-1">{user.email}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50">
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Grade</p>
                    <p className="text-lg font-bold text-slate-900 mt-1">Grade {user.grade}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50">
                    <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">School</p>
                    <p className="text-lg font-bold text-slate-900 mt-1">{user.school || "Not provided"}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Summary Stats */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={1}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            {/* Competitions Stat */}
            <div className="glass-card p-8 rounded-2xl bg-gradient-to-br from-purple-50/50 to-purple-100/30 border border-purple-200/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-2">Competitions Registered</p>
                  <p className="text-4xl font-black text-purple-600">{user.appliedCompetitions.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-purple-100">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </div>

            {/* Workshops Stat */}
            <div className="glass-card p-8 rounded-2xl bg-gradient-to-br from-orange-50/50 to-orange-100/30 border border-orange-200/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-2">Workshops Registered</p>
                  <p className="text-4xl font-black text-orange-600">{user.appliedWorkshops.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-orange-100">
                  <Calendar className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>

            {/* Total Paid Stat */}
            <div className="glass-card p-8 rounded-2xl bg-gradient-to-br from-teal-50/50 to-teal-100/30 border border-teal-200/20">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-600 uppercase tracking-wider mb-2">Total Paid</p>
                  <p className="text-4xl font-black text-teal-600">{formatCurrency(totalSpent)}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    {user.appliedCompetitions.length + user.appliedWorkshops.length} total events
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-teal-100">
                  <Clock className="h-6 w-6 text-teal-600" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Competitions Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={2}
            className="mb-8"
          >
            <div className="glass-card rounded-2xl bg-white p-8 border border-purple-200/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-purple-100">
                  <Calendar className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">My Competitions</h3>
                  <p className="text-sm text-slate-600">{user.appliedCompetitions.length} registered</p>
                </div>
              </div>

              {user.appliedCompetitions.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-lg">
                  <p className="text-slate-500 font-medium">You haven't registered for any competitions yet.</p>
                  <p className="text-sm text-slate-400 mt-1">Start exploring and register for an event!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-slate-200">
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Competition</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Date</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Status</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Fee</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Payment</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Days Remaining</th>
                      </tr>
                    </thead>
                    <tbody>
                      {user.appliedCompetitions.map((comp, idx) => {
                        const days = daysRemaining(comp.date);
                        return (
                          <tr key={idx} className="border-b border-slate-100 hover:bg-purple-50/50 transition-colors">
                            <td className="py-4 px-4 font-medium text-slate-900">{comp.competitionName}</td>
                            <td className="py-4 px-4 text-slate-600">
                              {new Date(comp.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </td>
                            <td className="py-4 px-4">
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                comp.status === 'Registered' ? 'bg-green-100 text-green-800' :
                                comp.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                                comp.status === 'Completed' ? 'bg-slate-100 text-slate-800' :
                                'bg-slate-100 text-slate-800'
                              }`}>
                                {comp.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 font-semibold text-emerald-700">
                              {formatCurrency(comp.amountPaid || 0)}
                            </td>
                            <td className="py-4 px-4">
                              <div className="text-xs text-slate-700">
                                <span className={`inline-block px-2 py-1 rounded-full font-semibold mb-1 ${
                                  comp.paymentStatus === "completed" ? "bg-green-100 text-green-800" :
                                  comp.paymentStatus === "failed" ? "bg-red-100 text-red-800" :
                                  "bg-yellow-100 text-yellow-800"
                                }`}>
                                  {(comp.paymentStatus || "pending").toUpperCase()}
                                </span>
                                <p>{(comp.paymentMethod || "-").toUpperCase()}</p>
                                <p className="text-slate-500">{comp.paymentId || "-"}</p>
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span className={`font-bold ${days < 3 ? 'text-orange-600' : days < 7 ? 'text-yellow-600' : 'text-green-600'}`}>
                                {days > 0 ? `${days} day${days !== 1 ? 's' : ''}` : 'Started'}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>

          {/* Workshops Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            custom={3}
          >
            <div className="glass-card rounded-2xl bg-white p-8 border border-orange-200/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-orange-100">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">My Workshops</h3>
                  <p className="text-sm text-slate-600">{user.appliedWorkshops.length} registered</p>
                </div>
              </div>

              {user.appliedWorkshops.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 rounded-lg">
                  <p className="text-slate-500 font-medium">You haven't registered for any workshops yet.</p>
                  <p className="text-sm text-slate-400 mt-1">Explore available workshops and join today!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-slate-200">
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Workshop</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Date</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Time</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Status</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Fee</th>
                        <th className="text-left py-4 px-4 font-bold text-slate-900">Payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      {user.appliedWorkshops.map((ws, idx) => (
                        <tr key={idx} className="border-b border-slate-100 hover:bg-orange-50/50 transition-colors">
                          <td className="py-4 px-4 font-medium text-slate-900">{ws.workshopName}</td>
                          <td className="py-4 px-4 text-slate-600">
                            {new Date(ws.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="py-4 px-4 text-slate-600">{ws.time}</td>
                          <td className="py-4 px-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              ws.status === 'Registered' ? 'bg-green-100 text-green-800' :
                              ws.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                              ws.status === 'Completed' ? 'bg-slate-100 text-slate-800' :
                              'bg-slate-100 text-slate-800'
                            }`}>
                              {ws.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 font-semibold text-emerald-700">
                            {formatCurrency(ws.amountPaid || 0)}
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-xs text-slate-700">
                              <span className={`inline-block px-2 py-1 rounded-full font-semibold mb-1 ${
                                ws.paymentStatus === "completed" ? "bg-green-100 text-green-800" :
                                ws.paymentStatus === "failed" ? "bg-red-100 text-red-800" :
                                "bg-yellow-100 text-yellow-800"
                              }`}>
                                {(ws.paymentStatus || "pending").toUpperCase()}
                              </span>
                              <p>{(ws.paymentMethod || "-").toUpperCase()}</p>
                              <p className="text-slate-500">{ws.paymentId || "-"}</p>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default UserDashboard;
