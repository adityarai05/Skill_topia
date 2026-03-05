import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Clock, Users, Calendar, ArrowLeft, AlertCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { competitions } from "@/data/events";
import { Competition } from "@/types/database";
import { useRegistration } from "@/contexts/RegistrationContext";

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.4 } }),
};

const CompetitionDetails = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isRegistered, user } = useRegistration();
  
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [registered, setRegistered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (slug) {
      const comp = competitions.find(c => c.slug === slug);
      if (comp) {
        setCompetition(comp);
        setRegistered(isRegistered(comp.id));
      }
    }
  }, [slug, isRegistered]);

  const handleRegister = async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (!competition) {
        throw new Error("Competition not found");
      }

      if (!user) {
        throw new Error("You must be logged in to register");
      }

      if (registered) {
        throw new Error("You're already registered for this competition!");
      }

      navigate(`/register?event=${competition.id}`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Registration failed";
      setError(errorMessage);
      console.error("Registration error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (!competition) {
    return (
      <section className="py-24">
        <div className="container text-center">
          <h1 className="text-2xl font-bold">Competition not found</h1>
          <Button asChild className="mt-4">
            <Link to="/competitions">Back to Competitions</Link>
          </Button>
        </div>
      </section>
    );
  }

  const getStatusBadge = (status: string) => {
    const statusColors: Record<string, string> = {
      active: 'bg-green-100 text-green-800 border border-green-300',
      upcoming: 'bg-blue-100 text-blue-800 border border-blue-300',
      closed: 'bg-red-100 text-red-800 border border-red-300',
      completed: 'bg-slate-100 text-slate-800 border border-slate-300',
    };
    const label = status === 'active' ? 'Active' : status === 'upcoming' ? 'Upcoming' : status === 'closed' ? 'Closed' : 'Completed';
    return <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status] || statusColors.upcoming}`}>{label}</span>;
  };

  const getTypeBadge = (type: string) => {
    const typeColors: Record<string, string> = {
      quiz: "bg-purple-100 text-purple-800 border border-purple-300",
      language: "bg-orange-100 text-orange-800 border border-orange-300",
      logical: "bg-teal-100 text-teal-800 border border-teal-300",
      drawing: "bg-pink-100 text-pink-800 border border-pink-300",
      storytelling: "bg-yellow-100 text-yellow-800 border border-yellow-300",
      coding: "bg-cyan-100 text-cyan-800 border border-cyan-300",
      talent: "bg-red-100 text-red-800 border border-red-300",
      puzzle: "bg-teal-100 text-teal-800 border border-teal-300",
      video: "bg-violet-100 text-violet-800 border border-violet-300",
    };
    return <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${typeColors[type] || typeColors.quiz}`}>{type}</span>;
  };

  return (
    <>
      <section className="bg-gradient-to-b from-purple-600 via-purple-500 to-orange-400 py-20">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4"
          >
            <Button variant="ghost" asChild className="text-white hover:text-white hover:bg-white/20 font-semibold">
              <Link to="/competitions" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" /> Back to Competitions
              </Link>
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap gap-3 mb-6"
          >
            {getStatusBadge(competition?.status || '')}
            {getTypeBadge(competition?.type || '')}
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight"
          >
            {competition?.title}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/90 max-w-2xl"
          >
            {competition?.description}
          </motion.p>
        </div>
      </section>

      <section className="py-12">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="rules">Rules</TabsTrigger>
                  <TabsTrigger value="tasks">Tasks</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>About This Competition</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="flex items-center gap-3">
                          <Users className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Eligibility</p>
                            <p className="font-medium">{competition.grades}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Duration</p>
                            <p className="font-medium">{competition.duration}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Venue</p>
                            <p className="font-medium">{competition.venue}, {competition.city}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Calendar className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="text-sm text-muted-foreground">Date</p>
                            <p className="font-medium">
                              {new Date(competition.date).toLocaleDateString("en-IN", { 
                                day: "numeric", month: "short", year: "numeric" 
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="rounded-lg bg-muted p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Seats Available</p>
                            <p className="text-2xl font-bold">{competition.seatsAvailable}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Total Seats</p>
                            <p className="text-2xl font-bold">{competition.seatsTotal}</p>
                          </div>
                        </div>
                        <div className="mt-2 h-2 rounded-full bg-muted-foreground/20">
                          <div 
                            className="h-2 rounded-full bg-accent" 
                            style={{ width: `${(competition.seatsAvailable / competition.seatsTotal) * 100}%` }} 
                          />
                        </div>
                      </div>

                      <div className="rounded-lg border p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Max Score</p>
                            <p className="text-2xl font-bold">{competition.maxScore} points</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Total Tasks</p>
                            <p className="text-2xl font-bold">{competition.tasks?.length || 0}</p>
                          </div>
                        </div>
                      </div>
                      <div className="rounded-lg border p-4">
                        <p className="text-sm text-muted-foreground">Entry Fee</p>
                        <p className="text-2xl font-bold text-emerald-700">Rs.{competition.price}</p>
                      </div>
                      {competition.slug.includes("spell-bee") && (
                        <div className="rounded-lg border p-4">
                          <h4 className="font-semibold">Learning Objectives</h4>
                          <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground">
                            <li>Vocabulary building</li>
                            <li>Pronunciation skills</li>
                            <li>Word confidence</li>
                            <li>Language appreciation</li>
                          </ul>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="rules" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Competition Rules</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="prose prose-sm max-w-none dark:prose-invert">
                        {competition.rules ? (
                          <ul className="space-y-2">
                            {competition.rules.split('\n').map((rule, index) => (
                              <li key={index} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                <span>{rule.replace(/^\d+\.\s*/, '')}</span>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-muted-foreground">No rules specified for this competition.</p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="tasks" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Competition Format & Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold">Format</h4>
                          <p className="mt-1 text-muted-foreground">{competition.description}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold">What You'll Learn</h4>
                          <ul className="mt-1 list-disc list-inside text-sm text-muted-foreground">
                            <li>Core subject knowledge</li>
                            <li>Problem-solving skills</li>
                            <li>Confidence building</li>
                            <li>Academic excellence</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="sticky top-4 glass-card p-8 rounded-2xl bg-gradient-to-br from-purple-50/50 to-orange-50/50 border border-purple-200/20"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Register for this Event</h3>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 flex gap-3"
                    >
                      <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-red-900">Registration Error</p>
                        <p className="text-sm text-red-700">{error}</p>
                      </div>
                    </motion.div>
                  )}

                  {registered ? (
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg bg-gradient-to-r from-green-100 to-teal-100 border border-green-200">
                        <p className="font-semibold text-green-900 flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" /> Already Registered
                        </p>
                        <p className="text-sm text-green-800 mt-1">You're all set for this competition!</p>
                      </div>
                      <Button asChild className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-lg" size="lg">
                        <Link to="/dashboard">View Dashboard</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-slate-600 text-sm">
                        Your profile details will be used for registration. Continue to secure payment checkout.
                      </p>
                      <p className="text-lg font-bold text-emerald-700">Fee: Rs.{competition.price}</p>
                      <Button 
                        onClick={handleRegister}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-orange-600 to-orange-700 text-white font-semibold rounded-lg hover:shadow-lg" 
                        size="lg"
                      >
                        {isLoading ? (
                          <span className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            Redirecting...
                          </span>
                        ) : (
                          "Proceed to Payment"
                        )}
                      </Button>
                    </div>
                  )}
                  
                  <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-200">
                    <p className="text-sm font-semibold text-slate-900 mb-1">Registration Deadline</p>
                    <p className="text-2xl font-black text-purple-600">
                      {competition && new Date(competition.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CompetitionDetails;
