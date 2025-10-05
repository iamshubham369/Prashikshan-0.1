
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { Student, Faculty } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Send, Eye, Loader2 } from 'lucide-react';
import { RecommendStudentDialog } from '@/components/faculty/recommend-student-dialog';
import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { doc, getDoc, collection } from 'firebase/firestore';

export default function FacultyStudentsPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [departmentStudents, setDepartmentStudents] = useState<Student[]>([]);
  const [studentsLoading, setStudentsLoading] = useState(true);

  const facultyProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, 'users', user.uid, 'facultyProfiles', user.uid);
  }, [firestore, user]);
  const { data: faculty, isLoading: facultyLoading } = useDoc<Faculty>(facultyProfileRef);

  const departmentId = faculty?.department?.toLowerCase().replace(/ /g, '-');
  const departmentRef = useMemoFirebase(() => {
      if (!departmentId) return null;
      return doc(firestore, 'departments', departmentId);
  }, [firestore, departmentId]);
  const { data: department, isLoading: departmentLoading } = useDoc(departmentRef);


  useEffect(() => {
    if (departmentLoading || !department || !firestore) return;

    const fetchStudents = async () => {
        setStudentsLoading(true);
        const studentIds = department.studentIds || [];
        if (studentIds.length === 0) {
            setDepartmentStudents([]);
            setStudentsLoading(false);
            return;
        }
        try {
            const studentDocs = await Promise.all(
                studentIds.map((id: string) => getDoc(doc(firestore, 'users', id, 'studentProfiles', id)))
            );
            const studentData = studentDocs.map(doc => doc.data() as Student).filter(Boolean);
            setDepartmentStudents(studentData);
        } catch (error) {
            console.error("Error fetching students from department:", error);
        } finally {
            setStudentsLoading(false);
        }
    };

    fetchStudents();
  }, [department, departmentLoading, firestore]);

  const handleRecommendClick = (student: Student) => {
    setSelectedStudent(student);
    setIsDialogOpen(true);
  };
  
  const isLoading = facultyLoading || studentsLoading;

  if (isLoading || !faculty) {
    return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  return (
    <div>
      <PageHeader
        title="Student List"
        description={`Manage and recommend students from the ${faculty.department} department.`}
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Skills</TableHead>
                <TableHead>Interests</TableHead>
                <TableHead className="text-right">Applications</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departmentStudents && departmentStudents.length > 0 ? departmentStudents.map(student => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={student.avatarUrl} alt={student.name} />
                        <AvatarFallback>{student.name?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{student.name}</div>
                        <div className="text-sm text-muted-foreground">{student.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {student.skills?.map(skill => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {student.interests?.map(interest => (
                        <Badge key={interest} variant="outline">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{student.appliedInternships}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/faculty/student/${student.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Activity
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleRecommendClick(student)}>
                          <Send className="mr-2 h-4 w-4" />
                          Recommend
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={5} className="text-center h-24">No students found in your department.</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <RecommendStudentDialog student={selectedStudent} isOpen={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </div>
  );
}
