import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import StudentCard from "@/components/StudentCard";
import CreateStudentCard from "@/components/CreateStudentCard";
import VerificationModal from "@/components/VerificationModal";
import { Input } from "@/components/ui/input";

interface Student {
  id: string;
  name: string;
  serialNo: string;
  className: string;
  photo?: string;
}

// Student data with photos
const studentsData: Student[] = [
  { id: "1", name: "Ayushmaan Singh", serialNo: "001", className: "CS-4A", photo: "/students/Ayushmaan singh Roll no- 1.png" },
  { id: "2", name: "Bhanu Sharam Yadav", serialNo: "002", className: "CS-4A", photo: "/students/Bhanu Sharam Yadav Roll no- 2.png" },
  { id: "3", name: "Bhargwi Raj", serialNo: "003", className: "CS-4A", photo: "/students/Bhargwi raj Roll no- 3.png" },
  { id: "4", name: "Bhavishya Raj Mishra", serialNo: "004", className: "CS-4A", photo: "/students/Bhavishya Raj Mishra rollno-4.png" },
  { id: "5", name: "Bhavya", serialNo: "005", className: "CS-4A", photo: "/students/Bhavya rollno-5.png" },
  { id: "6", name: "Bhavya Tyagi", serialNo: "006", className: "CS-4A", photo: "/students/bhavya tyagi rollno-6.png" },
  { id: "7", name: "Bhawana Pathak", serialNo: "007", className: "CS-4A", photo: "/students/Bhawana Pathak rollno-7.png" },
  { id: "8", name: "Bhawna Gautam", serialNo: "008", className: "CS-4A", photo: "/students/Bhawna Gautam rollno-8.png" },
  { id: "9", name: "Bhumi Bhardwaj", serialNo: "009", className: "CS-4A", photo: "/students/Bhumi Bhardwaj rollno-9.png" },
  { id: "10", name: "Chandra Vijay Singh", serialNo: "010", className: "CS-4A", photo: "/students/Chandra Vijay Singh rollno-10.png" },
  { id: "11", name: "Chirag Sharma", serialNo: "011", className: "CS-4A", photo: "/students/Chirag Sharma rollno-11.png" },
  { id: "12", name: "Dazy Baliyan", serialNo: "012", className: "CS-4A", photo: "/students/Dazy Baliyan rollno-12.png" },
  { id: "13", name: "Deepak", serialNo: "013", className: "CS-4B", photo: "/students/Deepak rollno-13.png" },
  { id: "14", name: "Deepak Sharma", serialNo: "014", className: "CS-4B", photo: "/students/Deepak Sharma rollno-14.png" },
  { id: "15", name: "Deepak Tyagi", serialNo: "015", className: "CS-4B", photo: "/students/Deepak Tyagi rollno-15.png" },
  { id: "16", name: "Deepali Gupta", serialNo: "016", className: "CS-4B", photo: "/students/Deepali Gupta rollno-16.png" },
  { id: "17", name: "Deepanshi Mishra", serialNo: "017", className: "CS-4B", photo: "/students/Deepanshi Mishra rollno-17.png" },
  { id: "18", name: "Deepanshu", serialNo: "018", className: "CS-4B", photo: "/students/Deepanshu rollno-18.png" },
  { id: "19", name: "Deepika Sharma", serialNo: "019", className: "CS-4B", photo: "/students/Deepika Sharma rollno-19.png" },
  { id: "20", name: "Dev Deep Mishra", serialNo: "020", className: "CS-4B", photo: "/students/Dev deep mishra rollno-20.png" },
  { id: "21", name: "Devansh Bhardwaj", serialNo: "021", className: "CS-4B", photo: "/students/Devansh Bhardwaj rollno-21.png" },
  { id: "22", name: "Devansh Garg", serialNo: "022", className: "CS-4B", photo: "/students/Devansh Garg rollno-22.png" },
  { id: "23", name: "Devansh Narvariya", serialNo: "023", className: "CS-4B", photo: "/students/Devansh Narvariya rollno-23.png" },
  { id: "24", name: "Devvansh Gupta", serialNo: "024", className: "CS-4B", photo: "/students/Devvansh gupta rollno-24.png" },
  { id: "25", name: "Dhruv Goel", serialNo: "025", className: "CS-4B", photo: "/students/Dhruv Goel rollno-25.png" },
  { id: "26", name: "Dhruv Mittal", serialNo: "026", className: "CS-4C", photo: "/students/Dhruv Mittal rollno-26.png" },
  { id: "27", name: "Divya Jha", serialNo: "027", className: "CS-4C", photo: "/students/Divya Jha rollno-27.png" },
  { id: "28", name: "Divyansh Singhal", serialNo: "028", className: "CS-4C", photo: "/students/Divyansh Singhal rollno-28.png" },
  { id: "29", name: "Eeshu Bhardwaj", serialNo: "029", className: "CS-4C", photo: "/students/Eeshu Bhardwaj rollno-29.png" },
  { id: "30", name: "Eshu Yadav", serialNo: "030", className: "CS-4C", photo: "/students/Eshu yadav rollno-30.png" },
  { id: "31", name: "Faisal Khan", serialNo: "031", className: "CS-4C", photo: "/students/Faisal Khan rollno-31.png" },
  { id: "32", name: "Faisal Khan", serialNo: "032", className: "CS-4C", photo: "/students/Faisal Khan rollno-32.png" },
  { id: "33", name: "Gagan Bana", serialNo: "033", className: "CS-4C", photo: "/students/Gagan Bana rollno-33.png" },
  { id: "34", name: "Gaurav Gupta", serialNo: "034", className: "CS-4C", photo: "/students/Gaurav Gupta rollno-34.png" },
  { id: "35", name: "Gaurav Gupta", serialNo: "035", className: "CS-4C", photo: "/students/Gaurav Gupta rollno-35.png" },
  { id: "36", name: "Gaurav Tyagi", serialNo: "036", className: "CS-4C", photo: "/students/Gaurav Tyagi rollno-36.png" },
  { id: "37", name: "Govind Sharma", serialNo: "037", className: "CS-4D", photo: "/students/Govind Sharma rollno-37.png" },
  { id: "38", name: "Gunjan Sharma", serialNo: "038", className: "CS-4D", photo: "/students/Gunjan Sharma rollno-38.png" },
  { id: "40", name: "Harsh Tiwari", serialNo: "040", className: "CS-4D", photo: "/students/Harsh Tiwari rollno-40.png" },
  { id: "41", name: "Harsh Verma", serialNo: "041", className: "CS-4D", photo: "/students/Harsh Verma rollno-41.png" },
  { id: "42", name: "Harshit Saini", serialNo: "042", className: "CS-4D", photo: "/students/Harshit Saini rollno-42.png" },
  { id: "43", name: "Hemank Kumar", serialNo: "043", className: "CS-4D", photo: "/students/Hemank Kumar rollno-43.png" },
  { id: "44", name: "Hemant Singh", serialNo: "044", className: "CS-4D", photo: "/students/Hemant Singh rollno-44.png" },
  { id: "45", name: "Himanshu Srivastav", serialNo: "045", className: "CS-4D", photo: "/students/Himanshu Srivastav rollno-45.png" },
  { id: "46", name: "Isha Singh", serialNo: "046", className: "CS-4D", photo: "/students/Isha Singh rollno-46.png" },
  { id: "47", name: "Ishika Tyagi", serialNo: "047", className: "CS-4D", photo: "/students/Ishika Tyagi rollno-47.png" },
  { id: "48", name: "Ishita Prajapati", serialNo: "048", className: "CS-4D", photo: "/students/Ishita prajapati rollno-48.png" },
  { id: "49", name: "Jagriti Gupta", serialNo: "049", className: "CS-4E", photo: "/students/Jagriti gupta rollno-49.png" },
  { id: "50", name: "Jatin Kumar", serialNo: "050", className: "CS-4E", photo: "/students/jatin kumar rollno-50.png" },
  { id: "51", name: "Kajal", serialNo: "051", className: "CS-4E", photo: "/students/Kajal rollno-51.png" },
  { id: "52", name: "Kajal Sharma", serialNo: "052", className: "CS-4E", photo: "/students/Kajal Sharma rollno-52.png" },
  { id: "54", name: "Kalash Diwaniya", serialNo: "054", className: "CS-4E", photo: "/students/Kalash Diwaniya rollno-54.png" },
  { id: "55", name: "Kali Bakshi", serialNo: "055", className: "CS-4E", photo: "/students/kali bakshi rollno-55.png" },
  { id: "56", name: "Kamlakar Tiwari", serialNo: "056", className: "CS-4E", photo: "/students/Kamlakar Tiwari rollno-56.png" },
  { id: "57", name: "Kanhaiya Pal", serialNo: "057", className: "CS-4E", photo: "/students/Kanhaiya Pal rollno--57.png" },
  { id: "58", name: "Kanupriya Goel", serialNo: "058", className: "CS-4E", photo: "/students/Kanupriya Goel rollno-58.png" },
  { id: "59", name: "Karmik Tyagi", serialNo: "059", className: "CS-4E", photo: "/students/Karmik Tyagi rollno-59.png" },
  { id: "60", name: "Kartik Madan", serialNo: "060", className: "CS-4E", photo: "/students/Kartik Madan rollno-60.png" },
  { id: "62", name: "Kashika Maheshwari", serialNo: "062", className: "CS-4E", photo: "/students/Kashika Maheshwari rollno-62.png" },
  { id: "63", name: "Kaushal Kumar", serialNo: "063", className: "CS-4E", photo: "/students/kaushal kumar rollno-63.png" },
];

const Students = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [customStudents, setCustomStudents] = useState<Student[]>([]);

  // Load custom students from localStorage
  useEffect(() => {
    const loadCustomStudents = () => {
      const stored = localStorage.getItem("customStudents");
      if (stored) {
        setCustomStudents(JSON.parse(stored));
      }
    };
    loadCustomStudents();
  }, []);

  const handleStudentClick = (student: Student) => {
    setSelectedStudent(student);
    setModalOpen(true);
  };

  const handleCardCreated = () => {
    // Reload custom students
    const stored = localStorage.getItem("customStudents");
    if (stored) {
      setCustomStudents(JSON.parse(stored));
    }
  };

  const handleDeleteStudent = (studentId: string) => {
    // Only allow deleting custom students
    const stored = localStorage.getItem("customStudents");
    if (stored) {
      const students = JSON.parse(stored);
      const filtered = students.filter((s: Student) => s.id !== studentId);
      localStorage.setItem("customStudents", JSON.stringify(filtered));
      setCustomStudents(filtered);
    }
  };

  // Combine default and custom students (custom students after default ones)
  const allStudents = useMemo(() => {
    return [...studentsData, ...customStudents];
  }, [customStudents]);

  // Filter students based on search query
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return allStudents;
    
    const query = searchQuery.toLowerCase();
    return allStudents.filter(student => 
      student.name.toLowerCase().includes(query) ||
      student.serialNo.includes(query) ||
      student.className.toLowerCase().includes(query)
    );
  }, [searchQuery, allStudents]);

  return (
    <div className="min-h-screen pt-16 sm:pt-20 md:pt-24 lg:pt-28 pb-8 sm:pb-12 md:pb-16 lg:pb-20">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 sm:mb-10 md:mb-14"
        >
          <motion.h1 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.span 
              className="bg-gradient-primary bg-clip-text text-transparent inline-block relative"
              animate={{ 
                textShadow: [
                  '0 0 20px rgba(103, 98, 252, 0.3)',
                  '0 0 40px rgba(103, 98, 252, 0.5)',
                  '0 0 20px rgba(103, 98, 252, 0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Our Students
            </motion.span>
          </motion.h1>
          <motion.p 
            className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Select a student to view their Codeforces journey and performance analytics
          </motion.p>
        </motion.div>

        {/* Search Bar - Fully responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-md mx-auto mb-6 sm:mb-10"
        >
          <div className="relative">
            <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 sm:w-5 sm:h-5" />
            <Input
              type="text"
              placeholder="Search by name, roll no, or class..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 sm:pl-12 pr-4 py-5 sm:py-6 text-base sm:text-lg rounded-xl border-2 focus:border-primary transition-all w-full"
            />
          </div>
          {searchQuery && (
            <p className="text-sm text-muted-foreground mt-2 text-center">
              Found {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
            </p>
          )}
        </motion.div>

        {/* Students Grid - Super responsive */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3 sm:gap-4 md:gap-5 lg:gap-6"
        >
          {filteredStudents.length > 0 ? (
            <>
              {/* All student cards */}
              {filteredStudents.map((student, index) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <StudentCard
                    name={student.name}
                    serialNo={student.serialNo}
                    className={student.className}
                    photo={student.photo}
                    onClick={() => handleStudentClick(student)}
                    onDelete={() => handleDeleteStudent(student.id)}
                  />
                </motion.div>
              ))}
              
              {/* Create card at the end (only when not searching) */}
              {!searchQuery && (
                <motion.div
                  key="create-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: filteredStudents.length * 0.05 }}
                >
                  <CreateStudentCard onCardCreated={handleCardCreated} />
                </motion.div>
              )}
            </>
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-xl text-muted-foreground">No students found matching "{searchQuery}"</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Verification Modal */}
      <VerificationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        studentName={selectedStudent?.name || ""}
        onCardCreated={handleCardCreated}
      />
    </div>
  );
};

export default Students;