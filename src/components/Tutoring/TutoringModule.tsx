import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Users,
  GraduationCap,
  Calendar,
  CreditCard,
  Settings,
  Edit,
  Download,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react"

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  grade: string
  subjects: string[]
  paymentStatus: string
  packageName: string
  enrollmentDate: string
  status: string
}

interface Session {
  id: string
  userId: string
  tutorName: string
  subject: string
  topic: string
  date: string
  time: string
  type: string
  status: string
  studentName: string
}

interface Payment {
  id: string
  userId: string
  studentName: string
  amount: number
  status: string
  method: string
  date: string
  packageName: string
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([])
  const [sessions, setSessions] = useState<Session[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isEditing, setIsEditing] = useState(false)

  useEffect(() => {
    // Load mock data - in real app this would come from API
    loadMockData()
  }, [])

  const loadMockData = () => {
    // Mock users data
    const mockUsers: User[] = [
      {
        id: "user_001",
        email: "john.doe@example.com",
        firstName: "John",
        lastName: "Doe",
        grade: "10",
        subjects: ["Mathematics", "Physical Science"],
        paymentStatus: "paid",
        packageName: "Standard",
        enrollmentDate: "2024-01-15",
        status: "active",
      },
      {
        id: "user_002",
        email: "jane.smith@example.com",
        firstName: "Jane",
        lastName: "Smith",
        grade: "11",
        subjects: ["Life Sciences", "Mathematics"],
        paymentStatus: "unpaid",
        packageName: "Basic",
        enrollmentDate: "2024-01-20",
        status: "active",
      },
      {
        id: "user_003",
        email: "mike.wilson@example.com",
        firstName: "Mike",
        lastName: "Wilson",
        grade: "12",
        subjects: ["Mathematics", "Physical Science", "Life Sciences"],
        paymentStatus: "paid",
        packageName: "Premium",
        enrollmentDate: "2024-01-10",
        status: "active",
      },
    ]

    // Mock sessions data
    const mockSessions: Session[] = [
      {
        id: "session_001",
        userId: "user_001",
        studentName: "John Doe",
        tutorName: "Ms. Sarah Johnson",
        subject: "Mathematics",
        topic: "Quadratic Equations",
        date: "2024-01-25",
        time: "4:00 PM",
        type: "online",
        status: "scheduled",
      },
      {
        id: "session_002",
        userId: "user_002",
        studentName: "Jane Smith",
        tutorName: "Dr. Lisa Brown",
        subject: "Life Sciences",
        topic: "Cell Biology",
        date: "2024-01-25",
        time: "3:00 PM",
        type: "physical",
        status: "attended",
      },
      {
        id: "session_003",
        userId: "user_003",
        studentName: "Mike Wilson",
        tutorName: "Mr. John Davis",
        subject: "Physical Science",
        topic: "Electricity",
        date: "2024-01-24",
        time: "2:00 PM",
        type: "online",
        status: "missed",
      },
    ]

    // Mock payments data
    const mockPayments: Payment[] = [
      {
        id: "payment_001",
        userId: "user_001",
        studentName: "John Doe",
        amount: 850,
        status: "completed",
        method: "card",
        date: "2024-01-15",
        packageName: "Standard",
      },
      {
        id: "payment_002",
        userId: "user_002",
        studentName: "Jane Smith",
        amount: 500,
        status: "pending",
        method: "eft",
        date: "2024-01-20",
        packageName: "Basic",
      },
      {
        id: "payment_003",
        userId: "user_003",
        studentName: "Mike Wilson",
        amount: 1200,
        status: "completed",
        method: "card",
        date: "2024-01-10",
        packageName: "Premium",
      },
    ]

    setUsers(mockUsers)
    setSessions(mockSessions)
    setPayments(mockPayments)
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || user.paymentStatus === filterStatus

    return matchesSearch && matchesFilter
  })

  const updatePaymentStatus = (userId: string, newStatus: string) => {
    setUsers((prev) => prev.map((user) => (user.id === userId ? { ...user, paymentStatus: newStatus } : user)))

    setPayments((prev) =>
      prev.map((payment) => (payment.userId === userId ? { ...payment, status: newStatus } : payment)),
    )
  }

  const updateUserStatus = (userId: string, newStatus: string) => {
    setUsers((prev) => prev.map((user) => (user.id === userId ? { ...user, status: newStatus } : user)))
  }

  const exportData = () => {
    const data = {
      users,
      sessions,
      payments,
      exportDate: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `viva-data-export-${new Date().toISOString().split("T")[0]}.json`
    a.click()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">V</span>
            </div>
            <span className="text-xl font-bold">Viva Admin</span>
          </div>

          <div className="flex items-center space-x-4">
            <Button onClick={exportData} variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Badge variant="default">Admin Dashboard</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage users, sessions, payments, and platform data</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl font-bold">{users.length}</p>
                </div>
                <Users className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Sessions</p>
                  <p className="text-2xl font-bold">{sessions.filter((s) => s.status === "scheduled").length}</p>
                </div>
                <Calendar className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Payments</p>
                  <p className="text-2xl font-bold">{payments.filter((p) => p.status === "pending").length}</p>
                </div>
                <CreditCard className="w-8 h-8 text-destructive" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Revenue (MTD)</p>
                  <p className="text-2xl font-bold">
                    R{payments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0)}
                  </p>
                </div>
                <GraduationCap className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="sessions">Sessions</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
            <TabsTrigger value="data">Data Management</TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage student accounts and enrollment status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4 mb-6">
                  <div className="flex-1">
                    <Input
                      placeholder="Search users by name or email..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="unpaid">Unpaid</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div>
                          <h4 className="font-medium">
                            {user.firstName} {user.lastName}
                          </h4>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">
                            Grade {user.grade} • {user.subjects.join(", ")} • {user.packageName}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            user.paymentStatus === "paid"
                              ? "default"
                              : user.paymentStatus === "unpaid"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {user.paymentStatus}
                        </Badge>
                        <Select
                          value={user.paymentStatus}
                          onValueChange={(value) => updatePaymentStatus(user.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="paid">Paid</SelectItem>
                            <SelectItem value="unpaid">Unpaid</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                          </SelectContent>
                        </Select>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sessions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Session Management</CardTitle>
                <CardDescription>Monitor and manage learning sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">
                          {session.subject} - {session.topic}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {session.studentName} with {session.tutorName}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {session.date} at {session.time} • {session.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            session.status === "attended"
                              ? "default"
                              : session.status === "missed"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {session.status === "attended" && <CheckCircle className="w-3 h-3 mr-1" />}
                          {session.status === "missed" && <XCircle className="w-3 h-3 mr-1" />}
                          {session.status === "scheduled" && <AlertTriangle className="w-3 h-3 mr-1" />}
                          {session.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Management</CardTitle>
                <CardDescription>Track and manage student payments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {payments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{payment.studentName}</h4>
                        <p className="text-sm text-muted-foreground">
                          R{payment.amount} • {payment.packageName} • {payment.method}
                        </p>
                        <p className="text-xs text-muted-foreground">{payment.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            payment.status === "completed"
                              ? "default"
                              : payment.status === "pending"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {payment.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Data Export</CardTitle>
                  <CardDescription>Export platform data for backup or analysis</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button onClick={exportData} className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Export All Data (JSON)
                  </Button>
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Exported data includes all user information, sessions, and payment records. Handle with care.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Database Schema</CardTitle>
                  <CardDescription>View the complete data structure</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-sm space-y-2">
                    <p>
                      <strong>Tables:</strong> users, parents, packages, payments, tutors, sessions, attendance,
                      progress, achievements, materials, admin_users
                    </p>
                    <p>
                      <strong>Total Fields:</strong> 80+ structured data fields
                    </p>
                    <p>
                      <strong>Relationships:</strong> Foreign keys linking users to sessions, payments, and progress
                    </p>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Settings className="w-4 h-4 mr-2" />
                    View Full Schema
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
