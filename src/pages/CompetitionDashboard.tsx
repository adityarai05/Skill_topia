import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Play, Save, CheckCircle, Clock, Trophy, AlertTriangle, ChevronRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { competitions } from "@/data/events";
import { Competition, Task, Progress as ProgressType } from "@/types/database";
import { useRegistration } from "@/contexts/RegistrationContext";

const CompetitionDashboard = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { 
    isRegistered, 
    getRegistrationForCompetition, 
    getProgressForCompetition, 
    saveCompetitionProgress 
  } = useRegistration();
  
  const [competition, setCompetition] = useState<Competition | null>(null);
  const [registered, setRegistered] = useState(false);
  const [progress, setProgress] = useState<ProgressType | null>(null);
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [accessDenied, setAccessDenied] = useState<string | null>(null);

  useEffect(() => {
    if (slug) {
      const comp = competitions.find(c => c.slug === slug);
      if (comp) {
        setCompetition(comp);
        
        // Check if user is registered
        if (!isRegistered(comp.id)) {
          setAccessDenied("You are not registered for this competition. Please register first.");
          return;
        }
        
        // Check if competition is closed
        if (comp.status === "closed") {
          setAccessDenied("This competition is currently closed.");
          return;
        }
        
        setRegistered(true);
        
        // Load progress
        const savedProgress = getProgressForCompetition(comp.id);
        if (savedProgress) {
          setProgress(savedProgress);
          setCurrentTaskIndex(savedProgress.taskIndex);
          setAnswers(savedProgress.answers || {});
          setSubmitted(savedProgress.completed);
          setScore(savedProgress.score);
        }
      } else {
        setAccessDenied("Competition not found.");
      }
    }
  }, [slug, isRegistered, getProgressForCompetition]);

  const handleAnswerChange = (taskId: string, answer: any) => {
    setAnswers(prev => ({
      ...prev,
      [taskId]: answer
    }));
  };

  const saveProgress = () => {
    if (!competition || !progress) return;
    
    const updatedProgress: ProgressType = {
      ...progress,
      taskIndex: currentTaskIndex,
      answers,
      lastUpdatedAt: new Date().toISOString()
    };
    
    saveCompetitionProgress(updatedProgress);
    setProgress(updatedProgress);
  };

  const calculateScore = (): number => {
    if (!competition || !competition.tasks) return 0;
    
    let totalScore = 0;
    competition.tasks.forEach(task => {
      const userAnswer = answers[task.id];
      if (task.type === "multiple-choice") {
        if (userAnswer === task.content.correctAnswer) {
          totalScore += task.points;
        }
      } else if (task.type === "short-answer") {
        if (userAnswer && userAnswer.toLowerCase().trim() === (task.content.correctAnswer as string)?.toLowerCase().trim()) {
          totalScore += task.points;
        }
      }
    });
    
    return totalScore;
  };

  const submitCompetition = () => {
    if (!competition || !progress) return;
    
    const finalScore = calculateScore();
    setScore(finalScore);
    setSubmitted(true);
    
    const updatedProgress: ProgressType = {
      ...progress,
      taskIndex: currentTaskIndex,
      answers,
      completed: true,
      score: finalScore,
      lastUpdatedAt: new Date().toISOString(),
      completedAt: new Date().toISOString()
    };
    
    saveCompetitionProgress(updatedProgress);
    setProgress(updatedProgress);
  };

  const nextTask = () => {
    if (competition && currentTaskIndex < competition.tasks.length - 1) {
      setCurrentTaskIndex(prev => prev + 1);
      saveProgress();
    }
  };

  const prevTask = () => {
    if (currentTaskIndex > 0) {
      setCurrentTaskIndex(prev => prev - 1);
    }
  };

  const restartCompetition = () => {
    setCurrentTaskIndex(0);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  if (accessDenied) {
    return (
      <section className="py-24">
        <div className="container text-center max-w-md">
          <Alert variant="destructive" className="mb-6">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>{accessDenied}</AlertDescription>
          </Alert>
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p className="text-muted-foreground mb-6">
            You need to be registered to access this competition dashboard.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link to="/competitions">Browse Competitions</Link>
            </Button>
            {competition && (
              <Button asChild variant="outline">
                <Link to={`/register?event=${competition.id}`}>Register Now</Link>
              </Button>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (!competition) {
    return (
      <section className="py-24">
        <div className="container text-center">
          <p>Loading...</p>
        </div>
      </section>
    );
  }

  const currentTask = competition.tasks?.[currentTaskIndex];
  const totalTasks = competition.tasks?.length || 0;
  const progressPercent = totalTasks > 0 ? ((currentTaskIndex + 1) / totalTasks) * 100 : 0;

  // If submitted, show results
  if (submitted) {
    const maxScore = competition.maxScore || 0;
    const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0;
    
    return (
      <>
        <section className="bg-primary py-12">
          <div className="container">
            <Button variant="ghost" asChild className="mb-4 text-primary-foreground hover:text-primary-foreground hover:bg-primary/80">
              <Link to={`/competitions/${competition.slug}`}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Competition
              </Link>
            </Button>
            <div className="text-center">
              <Trophy className="mx-auto h-16 w-16 text-accent mb-4" />
              <h1 className="text-3xl font-bold text-primary-foreground font-display">
                Competition Completed!
              </h1>
              <p className="text-primary-foreground/70 mt-2">
                Thank you for participating in {competition.title}
              </p>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Your Results</CardTitle>
                <CardDescription className="text-center">
                  Here's how you performed in the competition
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-6xl font-bold text-accent">{score}</p>
                  <p className="text-muted-foreground">out of {maxScore} points</p>
                </div>
                
                <Progress value={percentage} className="h-4" />
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-2xl font-bold">{totalTasks}</p>
                    <p className="text-xs text-muted-foreground">Total Tasks</p>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-2xl font-bold">{Math.round(percentage)}%</p>
                    <p className="text-xs text-muted-foreground">Accuracy</p>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <p className="text-2xl font-bold">{new Date().toLocaleDateString()}</p>
                    <p className="text-xs text-muted-foreground">Completed</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button onClick={restartCompetition} variant="outline" className="flex-1">
                    <RotateCcw className="mr-2 h-4 w-4" /> Try Again
                  </Button>
                  <Button asChild className="flex-1">
                    <Link to="/competitions">More Competitions</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="bg-primary py-8">
        <div className="container">
          <Button variant="ghost" asChild className="mb-4 text-primary-foreground hover:text-primary-foreground hover:bg-primary/80">
            <Link to={`/competitions/${competition.slug}`}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Competition
            </Link>
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-primary-foreground font-display">
                {competition.title}
              </h1>
              <p className="text-primary-foreground/70">Dashboard</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-primary-foreground/70">Task {currentTaskIndex + 1} of {totalTasks}</p>
              <Progress value={progressPercent} className="w-32 h-2 mt-1" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="container max-w-4xl">
          <Tabs value="tasks" className="w-full">
            <TabsList className="w-full justify-start mb-6">
              <TabsTrigger value="tasks">Tasks</TabsTrigger>
              <TabsTrigger value="overview">Overview</TabsTrigger>
            </TabsList>

            <TabsContent value="tasks">
              {currentTask ? (
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle>{currentTask.title}</CardTitle>
                        <CardDescription>{currentTask.description}</CardDescription>
                      </div>
                      <Badge variant="outline">{currentTask.points} points</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentTask.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="rounded-lg bg-muted p-4">
                          <p className="text-lg">{currentTask.content.question}</p>
                          {currentTask.timeLimit && (
                            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>{currentTask.timeLimit} minutes</span>
                            </div>
                          )}
                        </div>

                        {/* Multiple Choice */}
                        {currentTask.type === "multiple-choice" && currentTask.content.options && (
                          <div className="space-y-3">
                            <Label>Select your answer:</Label>
                            <RadioGroup
                              value={answers[currentTask.id] || ""}
                              onValueChange={(value) => handleAnswerChange(currentTask.id, value)}
                              className="space-y-2"
                            >
                              {currentTask.content.options.map((option, idx) => (
                                <div key={idx} className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-muted/50">
                                  <RadioGroupItem value={option} id={`option-${idx}`} />
                                  <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer">
                                    {option}
                                  </Label>
                                </div>
                              ))}
                            </RadioGroup>
                          </div>
                        )}

                        {/* Short Answer */}
                        {currentTask.type === "short-answer" && (
                          <div className="space-y-3">
                            <Label>Type your answer:</Label>
                            <Input
                              value={answers[currentTask.id] || ""}
                              onChange={(e) => handleAnswerChange(currentTask.id, e.target.value)}
                              placeholder="Type your answer here..."
                            />
                          </div>
                        )}

                        {/* Text/Story */}
                        {currentTask.type === "text" && (
                          <div className="space-y-3">
                            <Label>Write your story:</Label>
                            <Textarea
                              value={answers[currentTask.id] || ""}
                              onChange={(e) => handleAnswerChange(currentTask.id, e.target.value)}
                              placeholder={currentTask.content.placeholder || "Write here..."}
                              className="min-h-[200px]"
                              maxLength={currentTask.content.maxLength}
                            />
                            <p className="text-xs text-muted-foreground">
                              Max {currentTask.content.maxLength || 500} characters
                            </p>
                          </div>
                        )}

                        {/* Drawing */}
                        {currentTask.type === "drawing" && (
                          <div className="space-y-3">
                            <Alert>
                              <AlertDescription>
                                This is a drawing competition. In a real implementation, this would show a canvas for drawing.
                                For now, you can describe what you would draw.
                              </AlertDescription>
                            </Alert>
                            <Textarea
                              value={answers[currentTask.id] || ""}
                              onChange={(e) => handleAnswerChange(currentTask.id, e.target.value)}
                              placeholder="Describe your drawing..."
                              className="min-h-[200px]"
                            />
                          </div>
                        )}

                        {/* Code */}
                        {currentTask.type === "code" && (
                          <div className="space-y-3">
                            <Label>Write your code:</Label>
                            <Textarea
                              value={answers[currentTask.id] || ""}
                              onChange={(e) => handleAnswerChange(currentTask.id, e.target.value)}
                              placeholder="// Write your code here..."
                              className="min-h-[200px] font-mono text-sm"
                            />
                          </div>
                        )}

                        {/* Video */}
                        {currentTask.type === "video" && (
                          <div className="space-y-3">
                            <Alert>
                              <AlertDescription>
                                This is a video submission competition. In a real implementation, this would allow video upload or recording.
                              </AlertDescription>
                            </Alert>
                            <Textarea
                              value={answers[currentTask.id] || ""}
                              onChange={(e) => handleAnswerChange(currentTask.id, e.target.value)}
                              placeholder="Describe your video content or provide a link..."
                              className="min-h-[100px]"
                            />
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-4">
                          <Button
                            variant="outline"
                            onClick={prevTask}
                            disabled={currentTaskIndex === 0}
                          >
                            Previous
                          </Button>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" onClick={saveProgress}>
                              <Save className="mr-2 h-4 w-4" /> Save Progress
                            </Button>
                            
                            {currentTaskIndex === totalTasks - 1 ? (
                              <Button onClick={submitCompetition}>
                                <CheckCircle className="mr-2 h-4 w-4" /> Submit
                              </Button>
                            ) : (
                              <Button onClick={nextTask}>
                                Next <ChevronRight className="ml-2 h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">No tasks available.</p>
                  </CardContent>
                </Card>
              )}

              {/* Task Navigation */}
              {totalTasks > 0 && (
                <div className="mt-6">
                  <p className="text-sm text-muted-foreground mb-3">Jump to task:</p>
                  <div className="flex flex-wrap gap-2">
                    {competition.tasks.map((task, idx) => (
                      <Button
                        key={task.id}
                        variant={idx === currentTaskIndex ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentTaskIndex(idx)}
                        className="w-10 h-10 p-0"
                      >
                        {idx + 1}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle>Competition Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-sm text-muted-foreground">Total Tasks</p>
                      <p className="text-2xl font-bold">{totalTasks}</p>
                    </div>
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-sm text-muted-foreground">Max Score</p>
                      <p className="text-2xl font-bold">{competition.maxScore}</p>
                    </div>
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-sm text-muted-foreground">Duration</p>
                      <p className="text-2xl font-bold">{competition.duration}</p>
                    </div>
                    <div className="rounded-lg bg-muted p-4">
                      <p className="text-sm text-muted-foreground">Status</p>
                      <Badge>{competition.status}</Badge>
                    </div>
                  </div>
                  
                  <div className="rounded-lg border p-4">
                    <h4 className="font-semibold mb-2">Rules</h4>
                    <p className="text-sm text-muted-foreground">{competition.rules}</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
};

export default CompetitionDashboard;
