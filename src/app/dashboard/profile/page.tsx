"use client";

import { useState, useEffect } from "react";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, serverTimestamp } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, User, Mail, Calendar } from "lucide-react";

export default function ProfilePage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const userProfileRef = useMemoFirebase(() => {
    if (!db || !user?.uid) return null;
    return doc(db, "users", user.uid);
  }, [db, user?.uid]);
  
  const { data: profile, isLoading } = useDoc(userProfileRef);
  const [username, setUsername] = useState("");

  useEffect(() => {
    if (profile?.username) {
      setUsername(profile.username);
    }
  }, [profile]);

  const handleUpdateProfile = () => {
    if (!userProfileRef || !username) return;
    
    // Using set with merge is more robust than update in case the document was never fully initialized
    setDocumentNonBlocking(userProfileRef, {
      username,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    
    toast({
      title: "Profile updated",
      description: "Your display name has been saved successfully.",
    });
  };

  const formatDate = (dateValue: any) => {
    if (!dateValue) return "Member";
    // Handle Firestore Timestamp or ISO string
    const date = dateValue.toDate ? dateValue.toDate() : new Date(dateValue);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="flex h-[400px] w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold font-headline tracking-tight">Profile Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your identity and account details.</p>
      </div>

      <Card className="border-none shadow-2xl bg-card/50 backdrop-blur-xl overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/20 to-accent/20 relative">
          <div className="absolute -bottom-10 left-8">
            <div className="h-20 w-20 rounded-2xl bg-card border-4 border-background shadow-xl flex items-center justify-center overflow-hidden">
              <img 
                src={`https://picsum.photos/seed/${user?.uid || 'avatar'}/80/80`} 
                alt="Profile Avatar"
                className="object-cover h-full w-full"
              />
            </div>
          </div>
        </div>
        
        <CardHeader className="pt-14">
          <CardTitle className="text-2xl font-headline">Account Information</CardTitle>
          <CardDescription>Personal details and platform identity.</CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-muted-foreground">
                <Mail className="h-3.5 w-3.5" /> Email Address
              </Label>
              <Input id="email" value={user?.email || "Anonymous"} disabled className="bg-background/30 border-border/50 font-medium" />
              <p className="text-[10px] text-muted-foreground/60 italic">Managed via Authentication provider</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username" className="flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-muted-foreground">
                <User className="h-3.5 w-3.5" /> Display Name
              </Label>
              <Input 
                id="username" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your display name"
                className="bg-background/50 border-primary/20 focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-border/50">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Platform Member Since</p>
                <p className="font-semibold text-foreground">
                  {formatDate(profile?.createdAt)}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="bg-muted/30 p-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setUsername(profile?.username || "")}>Reset</Button>
          <Button onClick={handleUpdateProfile} className="px-8 bg-primary hover:bg-primary/90">
            Save Profile
          </Button>
        </CardFooter>
      </Card>
      
      <Card className="border-none shadow-xl bg-destructive/5 border-l-4 border-l-destructive">
        <CardHeader>
          <CardTitle className="text-lg text-destructive">Danger Zone</CardTitle>
          <CardDescription>Permanent account actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive" className="bg-destructive/10 text-destructive hover:bg-destructive hover:text-white transition-all">
            Deactivate Account
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}