import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, X, UserPlus } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";

interface CreateStudentCardProps {
  onCardCreated: () => void;
}

const CreateStudentCard = ({ onCardCreated }: CreateStudentCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !photo) return;

    // Get existing custom students from localStorage
    const existingStudents = JSON.parse(localStorage.getItem("customStudents") || "[]");
    
    // Generate a unique ID
    const newId = `custom-${Date.now()}`;
    
    // Calculate serial number starting from 064 (after the last default student 063)
    const serialNumber = String(64 + existingStudents.length).padStart(3, '0');
    
    // Create new student object
    const newStudent = {
      id: newId,
      name: name.trim(),
      serialNo: serialNumber,
      className: "Custom",
      photo: photo,
      isCustom: true,
    };

    // Save to localStorage
    existingStudents.push(newStudent);
    localStorage.setItem("customStudents", JSON.stringify(existingStudents));

    // Reset form
    setName("");
    setPhoto(null);
    setPhotoFile(null);
    setIsOpen(false);

    // Notify parent component
    onCardCreated();
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setPhotoFile(null);
  };

  return (
    <>
      {/* Create Card Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ y: -8, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className="group relative cursor-pointer touch-manipulation h-full"
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <div className="relative overflow-hidden rounded-lg sm:rounded-xl md:rounded-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10 border-2 border-dashed border-primary/30 hover:border-primary/60 shadow-soft hover:shadow-hover transition-all duration-300 p-3 sm:p-4 md:p-5 lg:p-6 h-full min-h-[180px] sm:min-h-[200px] md:min-h-[220px] flex items-center justify-center">
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-2 sm:mb-3 rounded-full bg-gradient-primary flex items-center justify-center"
            >
              <UserPlus className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary-foreground" />
            </motion.div>
            <h3 className="font-semibold text-xs sm:text-sm md:text-base text-foreground mb-0.5 sm:mb-1 px-2">
              Create Your Card
            </h3>
            <p className="text-[10px] sm:text-xs text-muted-foreground px-2">
              Add your profile
            </p>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-md my-8"
            >
              <Card className="p-4 sm:p-5 md:p-6 w-full">
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold">Create Your Card</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 sm:p-2 rounded-lg hover:bg-secondary transition-colors shrink-0"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label htmlFor="photo" className="text-sm sm:text-base">Your Photo</Label>
                  {!photo ? (
                    <label
                      htmlFor="photo"
                      className="flex flex-col items-center justify-center w-full h-40 sm:h-48 border-2 border-dashed border-border rounded-lg sm:rounded-xl cursor-pointer hover:border-primary/50 transition-colors bg-secondary/30"
                    >
                      <Upload className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground mb-2" />
                      <p className="text-xs sm:text-sm text-muted-foreground px-2 text-center">Click to upload photo</p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
                    </label>
                  ) : (
                    <div className="relative w-full h-40 sm:h-48 rounded-lg sm:rounded-xl overflow-hidden border-2 border-primary/20">
                      <img
                        src={photo}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="absolute top-2 right-2 p-1.5 sm:p-2 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
                      >
                        <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  )}
                  <input
                    id="photo"
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

                {/* Name Input */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm sm:text-base">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="text-sm sm:text-base h-10 sm:h-11"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full text-sm sm:text-base h-10 sm:h-11"
                  size="lg"
                  disabled={!name.trim() || !photo}
                >
                  Create Card
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
        </>
      )}
    </>
  );
};

export default CreateStudentCard;