import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle, Upload, UserPlus } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  onCardCreated?: () => void;
}

const VerificationModal = ({ isOpen, onClose, studentName, onCardCreated }: VerificationModalProps) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"kiet" | "choice" | "create-profile" | "input" | "denied">("kiet");
  const [codeforcesId, setCodeforcesId] = useState("");
  const [newProfileName, setNewProfileName] = useState("");
  const [newProfilePhoto, setNewProfilePhoto] = useState<string | null>(null);

  const handleKietResponse = (isFromKiet: boolean) => {
    if (isFromKiet) {
      setStep("input");
    } else {
      setStep("denied");
    }
  };

  const handleChoice = (choice: "create" | "existing") => {
    if (choice === "create") {
      setStep("create-profile");
    } else {
      setStep("input");
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProfilePhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProfileName.trim() || !newProfilePhoto) return;

    // Get existing custom students from localStorage
    const existingStudents = JSON.parse(localStorage.getItem("customStudents") || "[]");
    
    // Generate a unique ID
    const newId = `custom-${Date.now()}`;
    
    // Calculate serial number starting from 064 (after the last default student 063)
    const serialNumber = String(64 + existingStudents.length).padStart(3, '0');
    
    // Create new student object
    const newStudent = {
      id: newId,
      name: newProfileName.trim(),
      serialNo: serialNumber,
      className: "Custom",
      photo: newProfilePhoto,
      isCustom: true,
    };

    // Save to localStorage
    existingStudents.push(newStudent);
    localStorage.setItem("customStudents", JSON.stringify(existingStudents));

    // Notify parent and move to input step
    if (onCardCreated) {
      onCardCreated();
    }
    
    // Now ask for Codeforces ID
    setStep("input");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (codeforcesId.trim()) {
      // Redirect to internal analyzer with auto-search enabled
      navigate(`/analyzer?username=${encodeURIComponent(codeforcesId.trim())}&autoSearch=true`);
      onClose();
      resetModal();
    }
  };

  const handleRemovePhoto = () => {
    setNewProfilePhoto(null);
  };

  const resetModal = () => {
    setStep("kiet");
    setCodeforcesId("");
    setNewProfileName("");
    setNewProfilePhoto(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50 px-4"
          >
            <div className="bg-card border border-border rounded-xl sm:rounded-2xl shadow-2xl p-5 sm:p-6">
              {/* Close button */}
              <button
                onClick={() => {
                  onClose();
                  resetModal();
                }}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* KIET Verification Step */}
              {step === "kiet" && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">Verification Required</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Viewing analysis for <span className="font-semibold text-foreground">{studentName}</span>
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <p className="text-center font-medium mb-4">
                      Are you from KIET Group of Institutions?
                    </p>
                    <div className="flex gap-3">
                      <Button
                        onClick={() => handleKietResponse(true)}
                        className="flex-1"
                        variant="default"
                      >
                        Yes
                      </Button>
                      <Button
                        onClick={() => handleKietResponse(false)}
                        className="flex-1"
                        variant="outline"
                      >
                        No
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Choice Step - Create Profile or Use Existing */}
              {step === "choice" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">Choose an Option</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      How would you like to proceed?
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={() => handleChoice("create")}
                      className="w-full h-auto py-4 flex items-start gap-3"
                      variant="outline"
                    >
                      <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                        <UserPlus className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-semibold">Create Your Own Profile</p>
                        <p className="text-xs text-muted-foreground">Add your photo and name to create a custom card</p>
                      </div>
                    </Button>

                    <Button
                      onClick={() => handleChoice("existing")}
                      className="w-full h-auto py-4 flex items-start gap-3"
                      variant="outline"
                    >
                      <div className="p-2 rounded-lg bg-accent/10 shrink-0">
                        <Upload className="w-5 h-5 text-accent" />
                      </div>
                      <div className="text-left flex-1">
                        <p className="font-semibold">Enter Codeforces ID</p>
                        <p className="text-xs text-muted-foreground">View analysis for an existing Codeforces account</p>
                      </div>
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Create Profile Step */}
              {step === "create-profile" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">Create Your Profile</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Add your details to create a custom card
                    </p>
                  </div>

                  <form onSubmit={handleCreateProfile} className="space-y-4">
                    {/* Photo Upload */}
                    <div className="space-y-2">
                      <Label htmlFor="profile-photo">Your Photo</Label>
                      {!newProfilePhoto ? (
                        <label
                          htmlFor="profile-photo"
                          className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 transition-colors bg-secondary/30"
                        >
                          <Upload className="w-10 h-10 text-muted-foreground mb-2" />
                          <p className="text-sm text-muted-foreground">Click to upload photo</p>
                          <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
                        </label>
                      ) : (
                        <div className="relative w-full h-40 rounded-xl overflow-hidden border-2 border-primary/20">
                          <img
                            src={newProfilePhoto}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={handleRemovePhoto}
                            className="absolute top-2 right-2 p-2 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                      <input
                        id="profile-photo"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoUpload}
                        className="hidden"
                      />
                    </div>

                    {/* Name Input */}
                    <div className="space-y-2">
                      <Label htmlFor="profile-name">Your Name</Label>
                      <Input
                        id="profile-name"
                        placeholder="Enter your full name"
                        value={newProfileName}
                        onChange={(e) => setNewProfileName(e.target.value)}
                        required
                        className="text-base"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        type="button"
                        onClick={() => setStep("choice")}
                        variant="outline"
                        className="flex-1"
                      >
                        Back
                      </Button>
                      <Button
                        type="submit"
                        className="flex-1"
                        disabled={!newProfileName.trim() || !newProfilePhoto}
                      >
                        Continue
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Input Step */}
              {step === "input" && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">Enter Codeforces ID</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      Provide your Codeforces username to view the analysis
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="codeforcesId">Codeforces Username</Label>
                      <Input
                        id="codeforcesId"
                        placeholder="e.g., tourist, Benq, Errichto"
                        value={codeforcesId}
                        onChange={(e) => setCodeforcesId(e.target.value)}
                        required
                        autoFocus
                        className="text-base"
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter your Codeforces handle (username)
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {newProfileName && (
                        <Button
                          type="button"
                          onClick={() => setStep("create-profile")}
                          variant="outline"
                          className="flex-1"
                        >
                          Back
                        </Button>
                      )}
                      <Button type="submit" className="flex-1" size="lg">
                        View Analysis →
                      </Button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Denied Step */}
              {step === "denied" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-8 h-8 text-destructive" />
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">Access Restricted</h2>
                    <p className="text-sm sm:text-base text-muted-foreground">
                      This analyzer is exclusively available for KIET Group of Institutions members.
                    </p>
                  </div>

                  <Button
                    onClick={() => {
                      onClose();
                      resetModal();
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Close
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default VerificationModal;
