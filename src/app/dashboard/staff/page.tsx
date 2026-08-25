"use client";

import { useState } from "react";
import {
  initialStaffList,
  StaffMember,
  initialWeeklySchedule,
  EmployeeSchedule,
  DayShift,
} from "@/lib/mock-data";
import {
  UserCheck,
  Plus,
  Search,
  Filter,
  Phone,
  Calendar,
  Clock,
  Coins,
  Award,
  Star,
  CupSoda,
  CheckCircle2,
  Coffee,
  XCircle,
  Sparkles,
  LayoutGrid,
  List,
  CalendarDays,
  X,
  UserCog,
  Trash2,
  Sun,
  Sunset,
  Zap,
  Edit3,
  Pencil,
  Save,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ActiveTab = "profiles" | "schedule";
type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export default function StaffPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("profiles");
  const [staffList, setStaffList] = useState<StaffMember[]>(initialStaffList);
  const [scheduleList, setScheduleList] = useState<EmployeeSchedule[]>(initialWeeklySchedule);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<StaffMember | null>(null);

  // New Staff Form State
  const [newStaff, setNewStaff] = useState({
    name: "",
    nickname: "",
    role: "บาริสต้าประจำ" as StaffMember["role"],
    phone: "",
    salaryType: "เงินเดือนประจำ" as StaffMember["salaryType"],
    salaryAmount: "",
    shift: "กะเช้า (09:00 - 18:00)" as StaffMember["shift"],
    status: "กำลังปฏิบัติงาน" as StaffMember["status"],
    startDate: new Date().toISOString().split("T")[0],
  });

  const roles = ["all", "ผู้จัดการร้าน", "หัวหน้าบาริสต้า", "บาริสต้าประจำ", "พนักงานพาร์ทไทม์", "แคชเชียร์ & บริการ"];
  const shifts: StaffMember["shift"][] = [
    "กะเช้า (09:00 - 18:00)",
    "กะบ่าย-เย็น (12:00 - 21:00)",
    "เสาร์-อาทิตย์ (Weekend)",
    "เต็มวัน (09:30 - 20:30)",
  ];

  const daysOfWeek: { key: DayKey; labelTh: string; labelEn: string }[] = [
    { key: "mon", labelTh: "จันทร์", labelEn: "Mon" },
    { key: "tue", labelTh: "อังคาร", labelEn: "Tue" },
    { key: "wed", labelTh: "พุธ", labelEn: "Wed" },
    { key: "thu", labelTh: "พฤหัส", labelEn: "Thu" },
    { key: "fri", labelTh: "ศุกร์", labelEn: "Fri" },
    { key: "sat", labelTh: "เสาร์", labelEn: "Sat" },
    { key: "sun", labelTh: "อาทิตย์", labelEn: "Sun" },
  ];

  // Filter Staff
  const filteredStaff = staffList.filter((member) => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      member.name.toLowerCase().includes(searchLower) ||
      member.nickname.toLowerCase().includes(searchLower) ||
      member.id.toLowerCase().includes(searchLower) ||
      member.phone.includes(searchLower);

    const matchesRole = selectedRole === "all" || member.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  // Metric Calculations
  const onDutyCount = staffList.filter((s) => s.status === "กำลังปฏิบัติงาน").length;
  const totalPayroll = staffList.reduce((acc, curr) => acc + curr.salaryAmount, 0);
  const topBarista = [...staffList].sort((a, b) => b.monthlyCupsBrewed - a.monthlyCupsBrewed)[0];

  // Handle Add Staff
  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaff.name.trim()) return;

    const colors = [
      "from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)]",
      "from-[var(--color-pastel-blue)] to-[var(--color-pastel-green)]",
      "from-[var(--color-pastel-yellow)] to-[var(--color-pastel-orange)]",
      "from-purple-400 to-pink-400",
      "from-teal-400 to-emerald-400",
    ];

    const newId = `EMP-${String(staffList.length + 1).padStart(3, "0")}`;
    const avatar = colors[staffList.length % colors.length];

    const created: StaffMember = {
      id: newId,
      name: newStaff.name.trim(),
      nickname: newStaff.nickname.trim() || newStaff.name.slice(0, 4),
      role: newStaff.role,
      phone: newStaff.phone.trim() || "080-000-0000",
      salaryType: newStaff.salaryType,
      salaryAmount: parseFloat(newStaff.salaryAmount) || (newStaff.salaryType === "เงินเดือนประจำ" ? 18000 : 9000),
      shift: newStaff.shift,
      status: newStaff.status,
      startDate: newStaff.startDate,
      monthlyCupsBrewed: 0,
      rating: 5.0,
      avatarColor: avatar,
    };

    const newSchedule: EmployeeSchedule = {
      empId: newId,
      name: created.name,
      nickname: created.nickname,
      role: created.role,
      avatarColor: avatar,
      schedule: {
        mon: { type: "กะเช้า", time: "09:00-18:00" },
        tue: { type: "กะเช้า", time: "09:00-18:00" },
        wed: { type: "กะเช้า", time: "09:00-18:00" },
        thu: { type: "วันหยุด", time: "Day Off" },
        fri: { type: "กะเช้า", time: "09:00-18:00" },
        sat: { type: "เต็มวัน", time: "09:00-20:30" },
        sun: { type: "เต็มวัน", time: "09:00-20:30" },
      },
      totalHours: 48,
    };

    setStaffList([...staffList, created]);
    setScheduleList([...scheduleList, newSchedule]);
    setNewStaff({
      name: "",
      nickname: "",
      role: "บาริสต้าประจำ",
      phone: "",
      salaryType: "เงินเดือนประจำ",
      salaryAmount: "",
      shift: "กะเช้า (09:00 - 18:00)",
      status: "กำลังปฏิบัติงาน",
      startDate: new Date().toISOString().split("T")[0],
    });
    setIsAddModalOpen(false);
  };

  // Handle Edit Save
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStaff) return;

    // Update staff in list
    setStaffList(staffList.map((s) => (s.id === editingStaff.id ? editingStaff : s)));

    // Update schedule info (name, nickname, role)
    setScheduleList(
      scheduleList.map((sc) =>
        sc.empId === editingStaff.id
          ? {
              ...sc,
              name: editingStaff.name,
              nickname: editingStaff.nickname,
              role: editingStaff.role,
            }
          : sc
      )
    );

    setEditingStaff(null);
  };

  // Cycle/Toggle Shift on click
  const handleCycleShift = (empId: string, day: DayKey) => {
    const shiftSequence: { type: DayShift["type"]; time: string }[] = [
      { type: "กะเช้า", time: "09:00-18:00" },
      { type: "กะบ่าย", time: "12:00-21:00" },
      { type: "เต็มวัน", time: "09:00-20:30" },
      { type: "วันหยุด", time: "Day Off" },
    ];

    setScheduleList((prev) =>
      prev.map((emp) => {
        if (emp.empId === empId) {
          const currentType = emp.schedule[day].type;
          const currentIndex = shiftSequence.findIndex((s) => s.type === currentType);
          const nextIndex = (currentIndex + 1) % shiftSequence.length;
          const nextShift = shiftSequence[nextIndex];

          const updatedSchedule = {
            ...emp.schedule,
            [day]: nextShift,
          };

          // Re-calculate hours
          let total = 0;
          Object.values(updatedSchedule).forEach((s) => {
            if (s.type === "กะเช้า" || s.type === "กะบ่าย") total += 8;
            else if (s.type === "เต็มวัน") total += 10;
          });

          return {
            ...emp,
            schedule: updatedSchedule,
            totalHours: total,
          };
        }
        return emp;
      })
    );
  };

  // Toggle Staff Status
  const handleStatusChange = (id: string, newStatus: StaffMember["status"]) => {
    setStaffList(staffList.map((s) => (s.id === id ? { ...s, status: newStatus } : s)));
  };

  // Delete Staff
  const handleDeleteStaff = (id: string) => {
    if (confirm("คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลพนักงานคนนี้?")) {
      setStaffList(staffList.filter((s) => s.id !== id));
      setScheduleList(scheduleList.filter((s) => s.empId !== id));
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">จัดการพนักงาน (Staff & Schedules)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            บริหารทีมบาริสต้า แก้ไขปรับเงินเดือน/ตำแหน่ง จัดตารางกะการทำงานประจำสัปดาห์
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          {/* Tab Pill Buttons */}
          <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-2xl border border-border/40 text-xs font-semibold shadow-inner">
            <button
              onClick={() => setActiveTab("profiles")}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "profiles"
                  ? "bg-white dark:bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              👥 รายชื่อพนักงาน
            </button>
            <button
              onClick={() => setActiveTab("schedule")}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                activeTab === "schedule"
                  ? "bg-white dark:bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              📅 ตารางการทำงาน
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-primary hover:bg-[var(--color-pastel-red)] text-white px-5 py-2 rounded-2xl text-xs font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ เพิ่มพนักงานใหม่</span>
          </button>
        </div>
      </div>

      {/* Floating Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Staff */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">พนักงานทั้งหมด</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">
            {staffList.length} <span className="text-sm font-normal text-muted-foreground">คน</span>
          </p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>ประจำ 3 คน &bull; พาร์ทไทม์ 2 คน</span>
          </div>
        </div>

        {/* On Duty Staff */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-green)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">กำลังปฏิบัติงานวันนี้</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-[var(--color-pastel-green)]">
            {onDutyCount} <span className="text-sm font-normal text-muted-foreground">คน</span>
          </p>
          <div className="mt-3 flex items-center text-xs text-[var(--color-pastel-green)] font-semibold">
            <span>พร้อมบริการหน้าร้าน & ชงเดลิเวอรี่</span>
          </div>
        </div>

        {/* Total Payroll */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ยอดเงินเดือน & ค่าจ้างรวม</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-orange)]/20 text-primary flex items-center justify-center">
              <Coins className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{totalPayroll.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>ตัดรอบจ่ายวันที่ 28 ของเดือน</span>
          </div>
        </div>

        {/* Top Barista */}
        <div className="bg-gradient-to-br from-[var(--color-pastel-yellow)]/20 to-[var(--color-pastel-orange)]/15 p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-foreground">บาริสต้าดีเด่นประจำเดือน</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-foreground truncate">
            น้อง{topBarista?.nickname}{" "}
            <span className="text-xs font-normal text-muted-foreground">({topBarista?.name.split(" ")[0]})</span>
          </p>
          <div className="mt-3 flex items-center justify-between text-xs font-bold text-foreground/80">
            <span className="flex items-center gap-1 text-primary">
              <CupSoda className="w-3.5 h-3.5" /> {topBarista?.monthlyCupsBrewed.toLocaleString()} แก้ว
            </span>
            <span className="flex items-center gap-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-amber-400" /> {topBarista?.rating}
            </span>
          </div>
        </div>
      </div>

      {/* TAB 1: STAFF PROFILES */}
      {activeTab === "profiles" && (
        <div className="space-y-6">
          {/* AI Smart Scheduling Strategy Card */}
          <div className="bg-gradient-to-r from-[var(--color-pastel-orange)]/15 via-background to-[var(--color-pastel-blue)]/15 p-6 rounded-3xl border border-white/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] text-white flex items-center justify-center shrink-0 shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-foreground text-base flex items-center gap-2">
                  คำแนะนำการจัดตารางกะจาก CEOS AI (Staff Optimizer)
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                  "ช่วงวันเสาร์-อาทิตย์ เวลา <b>13:00 - 17:00 น.</b> สถิติชี้ว่ามีออเดอร์เดลิเวอรี่และหน้าร้านพร้อมกันกว่า 85 แก้ว/ชม. แนะนำให้จัด <b>บาริสต้า 3 คน (ประจำ 2 + พาร์ทไทม์ 1)</b> จะช่วยลดเวลารอคิวเหลือเฉลี่ยเพียง <b>2.5 นาที/แก้ว</b>"
                </p>
              </div>
            </div>
          </div>

          {/* Filter and Search Bar */}
          <div className="bg-card p-4 rounded-3xl border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="ค้นหาชื่อพนักงาน, ชื่อเล่น, รหัส, เบอร์โทร..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-muted/40 border border-border/50 pl-10 pr-4 py-2 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
              />
            </div>

            {/* Role Pills and View Toggle */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none justify-between md:justify-end">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <Filter className="w-4 h-4 text-muted-foreground shrink-0 ml-1 hidden sm:block" />
                {roles.map((role) => (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium shrink-0 transition-all duration-200 cursor-pointer ${
                      selectedRole === role
                        ? "bg-primary text-white shadow-sm"
                        : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {role === "all" ? "ทุกตำแหน่ง" : role}
                  </button>
                ))}
              </div>

              {/* Grid vs Table View Switch */}
              <div className="flex items-center gap-1 bg-muted p-1 rounded-2xl border border-border/40 shrink-0 ml-2">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white dark:bg-card text-foreground shadow-xs"
                      : "text-muted-foreground"
                  }`}
                  title="มุมมองการ์ด"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-1.5 rounded-xl transition-all cursor-pointer ${
                    viewMode === "table"
                      ? "bg-white dark:bg-card text-foreground shadow-xs"
                      : "text-muted-foreground"
                  }`}
                  title="มุมมองตาราง"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Grid or Table */}
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredStaff.map((staff) => (
                <div
                  key={staff.id}
                  className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
                >
                  <div>
                    {/* Card Top: Avatar, Edit Button & Delete Button */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${staff.avatarColor} text-white flex items-center justify-center font-bold text-lg shadow-sm`}
                        >
                          {staff.nickname.slice(0, 1)}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-bold text-foreground text-base group-hover:text-primary transition-colors">
                              {staff.name}
                            </h4>
                            <span className="text-xs text-primary font-extrabold">({staff.nickname})</span>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {staff.id} &bull; {staff.role}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingStaff(staff)}
                          className="p-1.5 rounded-xl hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all cursor-pointer"
                          title="แก้ไขข้อมูลพนักงาน & ปรับเงินเดือน"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteStaff(staff.id)}
                          className="p-1.5 rounded-xl hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-all cursor-pointer"
                          title="ลบพนักงาน"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Status Toggle Badge */}
                    <div className="mb-4 flex items-center justify-between bg-muted/30 p-2.5 rounded-2xl border border-border/40">
                      <span className="text-xs font-semibold text-muted-foreground">สถานะปัจจุบัน:</span>
                      <select
                        value={staff.status}
                        onChange={(e) =>
                          handleStatusChange(staff.id, e.target.value as StaffMember["status"])
                        }
                        className={`text-xs font-bold px-2.5 py-1 rounded-xl outline-none border border-transparent transition-all cursor-pointer ${
                          staff.status === "กำลังปฏิบัติงาน"
                            ? "bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)]"
                            : staff.status === "พักเบรก"
                            ? "bg-[var(--color-pastel-yellow)]/30 text-amber-600"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <option value="กำลังปฏิบัติงาน">🟢 กำลังปฏิบัติงาน</option>
                        <option value="พักเบรก">☕ พักเบรก</option>
                        <option value="วันหยุด">⚪ วันหยุด</option>
                        <option value="ลาหยุด">🔴 ลาหยุด</option>
                      </select>
                    </div>

                    {/* Details List */}
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-primary" /> กะการทำงาน
                        </span>
                        <span className="font-semibold text-foreground">{staff.shift}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[var(--color-pastel-blue)]" /> เบอร์โทร
                        </span>
                        <span className="font-medium text-foreground">{staff.phone}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Coins className="w-3.5 h-3.5 text-[var(--color-pastel-orange)]" /> ค่าตอบแทน
                        </span>
                        <span className="font-bold text-foreground">
                          ฿{staff.salaryAmount.toLocaleString()}{" "}
                          <span className="text-[11px] font-normal text-muted-foreground">
                            ({staff.salaryType === "เงินเดือนประจำ" ? "เดือน" : "ชม."})
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Stats & Edit Button */}
                  <div className="mt-4 pt-3.5 border-t border-border/50 flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold text-foreground">
                      <CupSoda className="w-3.5 h-3.5 text-primary" /> ชงแล้ว{" "}
                      {staff.monthlyCupsBrewed.toLocaleString()} แก้ว
                    </span>
                    <button
                      onClick={() => setEditingStaff(staff)}
                      className="px-3 py-1 rounded-xl bg-muted/60 hover:bg-primary hover:text-white text-muted-foreground font-semibold text-[11px] transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>แก้ไข</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border/50 select-none">
                    <tr>
                      <th className="px-6 py-4 font-semibold">รหัส / พนักงาน</th>
                      <th className="px-6 py-4 font-semibold">ตำแหน่ง</th>
                      <th className="px-6 py-4 font-semibold">กะการทำงาน</th>
                      <th className="px-6 py-4 font-semibold">เบอร์โทรศัพท์</th>
                      <th className="px-6 py-4 font-semibold text-right">ค่าตอบแทน</th>
                      <th className="px-6 py-4 font-semibold text-center">สถิติการชง</th>
                      <th className="px-6 py-4 font-semibold text-center">สถานะ</th>
                      <th className="px-6 py-4 font-semibold text-right">จัดการ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {filteredStaff.map((staff) => (
                      <tr key={staff.id} className="hover:bg-muted/20 transition-colors group">
                        <td className="px-6 py-4 font-medium text-foreground">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-8 h-8 rounded-xl bg-gradient-to-br ${staff.avatarColor} text-white flex items-center justify-center font-bold text-xs shrink-0`}
                            >
                              {staff.nickname.slice(0, 1)}
                            </div>
                            <div>
                              <p className="font-bold text-foreground group-hover:text-primary transition-colors">
                                {staff.name} ({staff.nickname})
                              </p>
                              <span className="text-xs text-muted-foreground">{staff.id}</span>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span className="bg-muted px-2.5 py-1 rounded-xl text-xs font-semibold text-muted-foreground">
                            {staff.role}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-xs font-medium text-foreground">{staff.shift}</td>

                        <td className="px-6 py-4 text-xs text-muted-foreground">{staff.phone}</td>

                        <td className="px-6 py-4 text-right font-extrabold text-foreground text-sm">
                          ฿{staff.salaryAmount.toLocaleString()}
                        </td>

                        <td className="px-6 py-4 text-center">
                          <span className="text-xs font-bold text-primary">
                            {staff.monthlyCupsBrewed.toLocaleString()} แก้ว
                          </span>
                        </td>

                        <td className="px-6 py-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              staff.status === "กำลังปฏิบัติงาน"
                                ? "bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)]"
                                : staff.status === "พักเบรก"
                                ? "bg-[var(--color-pastel-yellow)]/30 text-amber-600"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {staff.status}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => setEditingStaff(staff)}
                              className="p-2 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all cursor-pointer"
                              title="แก้ไขข้อมูลพนักงาน"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteStaff(staff.id)}
                              className="p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all cursor-pointer"
                              title="ลบพนักงาน"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEEKLY SHIFT SCHEDULE */}
      {activeTab === "schedule" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Shift Schedule Info Card */}
          <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/15 text-primary flex items-center justify-center font-bold">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  ตารางกะการทำงานประจำสัปดาห์ (Weekly Shift Roster)
                </h3>
                <p className="text-xs text-muted-foreground">
                  คลิกที่ช่องของวันเพื่อเปลี่ยนกะการทำงาน (กะเช้า ➔ กะบ่าย ➔ เต็มวัน ➔ วันหยุด) ได้ทันที
                </p>
              </div>
            </div>

            {/* Shift Color Legend */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[var(--color-pastel-orange)]/20 text-primary font-bold">
                <Sun className="w-3 h-3" /> กะเช้า (09:00-18:00)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] font-bold">
                <Sunset className="w-3 h-3" /> กะบ่าย (12:00-21:00)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] font-bold">
                <Zap className="w-3 h-3" /> เต็มวัน (09:00-20:30)
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-muted text-muted-foreground font-semibold">
                ☕ วันหยุด
              </span>
            </div>
          </div>

          {/* Roster Table Grid */}
          <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-center">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/40 border-b border-border/50 select-none">
                  <tr>
                    <th className="px-5 py-4 font-semibold text-left min-w-[180px]">พนักงาน</th>
                    {daysOfWeek.map((day) => (
                      <th
                        key={day.key}
                        className={`px-3 py-4 font-semibold min-w-[120px] ${
                          day.key === "sat" || day.key === "sun"
                            ? "bg-primary/5 text-primary font-bold"
                            : ""
                        }`}
                      >
                        <div className="flex flex-col items-center">
                          <span>{day.labelTh}</span>
                          <span className="text-[10px] font-normal text-muted-foreground">({day.labelEn})</span>
                        </div>
                      </th>
                    ))}
                    <th className="px-4 py-4 font-semibold text-right min-w-[100px]">รวม ชม.</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border/50 text-xs">
                  {scheduleList.map((emp) => (
                    <tr key={emp.empId} className="hover:bg-muted/10 transition-colors">
                      {/* Employee Info */}
                      <td className="px-5 py-4 text-left font-medium text-foreground">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-8 h-8 rounded-xl bg-gradient-to-br ${emp.avatarColor} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}
                          >
                            {emp.nickname.slice(0, 1)}
                          </div>
                          <div>
                            <p className="font-bold text-foreground">น้อง{emp.nickname}</p>
                            <p className="text-[11px] text-muted-foreground truncate max-w-[120px]">{emp.role}</p>
                          </div>
                        </div>
                      </td>

                      {/* Day Shifts */}
                      {daysOfWeek.map((day) => {
                        const shift = emp.schedule[day.key];

                        let badgeColor = "bg-muted/70 text-muted-foreground hover:bg-muted";
                        let icon = Coffee;

                        if (shift.type === "กะเช้า") {
                          badgeColor =
                            "bg-[var(--color-pastel-orange)]/15 hover:bg-[var(--color-pastel-orange)]/25 text-primary border border-[var(--color-pastel-orange)]/30 font-bold";
                          icon = Sun;
                        } else if (shift.type === "กะบ่าย") {
                          badgeColor =
                            "bg-[var(--color-pastel-blue)]/15 hover:bg-[var(--color-pastel-blue)]/25 text-[var(--color-pastel-blue)] border border-[var(--color-pastel-blue)]/30 font-bold";
                          icon = Sunset;
                        } else if (shift.type === "เต็มวัน") {
                          badgeColor =
                            "bg-[var(--color-pastel-green)]/15 hover:bg-[var(--color-pastel-green)]/25 text-[var(--color-pastel-green)] border border-[var(--color-pastel-green)]/30 font-bold";
                          icon = Zap;
                        }

                        const IconComponent = icon;

                        return (
                          <td key={day.key} className="px-2 py-3">
                            <button
                              onClick={() => handleCycleShift(emp.empId, day.key)}
                              className={`w-full py-2 px-1.5 rounded-2xl transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 shadow-2xs hover:scale-105 active:scale-95 ${badgeColor}`}
                              title="คลิกเพื่อสลับกะ"
                            >
                              <div className="flex items-center gap-1">
                                <IconComponent className="w-3 h-3 shrink-0" />
                                <span className="text-[11px] leading-none">{shift.type}</span>
                              </div>
                              <span className="text-[9px] opacity-75 leading-tight">{shift.time}</span>
                            </button>
                          </td>
                        );
                      })}

                      {/* Total Scheduled Hours */}
                      <td className="px-4 py-4 text-right font-extrabold text-foreground text-sm">
                        {emp.totalHours} <span className="text-xs font-normal text-muted-foreground">ชม.</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* EDIT STAFF MODAL */}
      <AnimatePresence>
        {editingStaff && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingStaff(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-card border border-white/80 shadow-2xl rounded-3xl p-6 md:p-8 z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <Pencil className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      แก้ไขข้อมูลพนักงาน ({editingStaff.nickname})
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      ปรับเงินเดือน ตำแหน่ง กะการทำงาน และสถานะของพนักงาน
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setEditingStaff(null)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Edit Form */}
              <form onSubmit={handleSaveEdit} className="space-y-4 pt-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      ชื่อ-นามสกุล <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={editingStaff.name}
                      onChange={(e) => setEditingStaff({ ...editingStaff, name: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ชื่อเล่น</label>
                    <input
                      type="text"
                      value={editingStaff.nickname}
                      onChange={(e) => setEditingStaff({ ...editingStaff, nickname: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-bold text-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ตำแหน่ง</label>
                    <select
                      value={editingStaff.role}
                      onChange={(e) =>
                        setEditingStaff({ ...editingStaff, role: e.target.value as StaffMember["role"] })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer font-medium"
                    >
                      {roles
                        .filter((r) => r !== "all")
                        .map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">เบอร์โทรศัพท์</label>
                    <input
                      type="text"
                      value={editingStaff.phone}
                      onChange={(e) => setEditingStaff({ ...editingStaff, phone: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      ประเภทค่าตอบแทน
                    </label>
                    <select
                      value={editingStaff.salaryType}
                      onChange={(e) =>
                        setEditingStaff({
                          ...editingStaff,
                          salaryType: e.target.value as StaffMember["salaryType"],
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      <option value="เงินเดือนประจำ">เงินเดือนประจำ (บาท/เดือน)</option>
                      <option value="รายชั่วโมง (60฿/ชม.)">รายชั่วโมง (60 บ./ชม.)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      จำนวนเงินเดือน / ค่าจ้าง (บาท) <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      value={editingStaff.salaryAmount}
                      onChange={(e) =>
                        setEditingStaff({
                          ...editingStaff,
                          salaryAmount: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-bold text-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">กะการทำงาน</label>
                    <select
                      value={editingStaff.shift}
                      onChange={(e) =>
                        setEditingStaff({ ...editingStaff, shift: e.target.value as StaffMember["shift"] })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      {shifts.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">สถานะการทำงาน</label>
                    <select
                      value={editingStaff.status}
                      onChange={(e) =>
                        setEditingStaff({
                          ...editingStaff,
                          status: e.target.value as StaffMember["status"],
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer font-bold"
                    >
                      <option value="กำลังปฏิบัติงาน">🟢 กำลังปฏิบัติงาน (On Duty)</option>
                      <option value="พักเบรก">☕ พักเบรก (On Break)</option>
                      <option value="วันหยุด">⚪ วันหยุด (Day Off)</option>
                      <option value="ลาหยุด">🔴 ลาหยุด (On Leave)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      ยอดชงสะสม (แก้ว)
                    </label>
                    <input
                      type="number"
                      value={editingStaff.monthlyCupsBrewed}
                      onChange={(e) =>
                        setEditingStaff({
                          ...editingStaff,
                          monthlyCupsBrewed: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      คะแนนรีวิวการบริการ (เต็ม 5.0)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      max="5"
                      value={editingStaff.rating}
                      onChange={(e) =>
                        setEditingStaff({
                          ...editingStaff,
                          rating: parseFloat(e.target.value) || 5.0,
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-bold text-amber-500"
                    />
                  </div>
                </div>

                {/* Modal Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/60 mt-4">
                  <button
                    type="button"
                    onClick={() => setEditingStaff(null)}
                    className="px-5 py-2.5 rounded-2xl text-sm font-medium text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl text-sm font-medium bg-primary hover:bg-[var(--color-pastel-red)] text-white shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>บันทึกการแก้ไข</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD STAFF MODAL */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-card border border-white/80 shadow-2xl rounded-3xl p-6 md:p-8 z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">เพิ่มพนักงานร้านชานม</h3>
                    <p className="text-xs text-muted-foreground">บันทึกข้อมูลบาริสต้าใหม่เข้าสู่ระบบร้านค้า</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddStaff} className="space-y-4 pt-4">
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      ชื่อ-นามสกุล <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น วรรณพร แจ่มใส"
                      value={newStaff.name}
                      onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ชื่อเล่น</label>
                    <input
                      type="text"
                      placeholder="เช่น แพรว"
                      value={newStaff.nickname}
                      onChange={(e) => setNewStaff({ ...newStaff, nickname: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-bold text-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ตำแหน่ง</label>
                    <select
                      value={newStaff.role}
                      onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value as StaffMember["role"] })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      {roles
                        .filter((r) => r !== "all")
                        .map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">เบอร์โทรศัพท์</label>
                    <input
                      type="text"
                      placeholder="081-234-5678"
                      value={newStaff.phone}
                      onChange={(e) => setNewStaff({ ...newStaff, phone: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">กะการทำงาน</label>
                    <select
                      value={newStaff.shift}
                      onChange={(e) => setNewStaff({ ...newStaff, shift: e.target.value as StaffMember["shift"] })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      {shifts.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ประเภทค่าตอบแทน</label>
                    <select
                      value={newStaff.salaryType}
                      onChange={(e) =>
                        setNewStaff({
                          ...newStaff,
                          salaryType: e.target.value as StaffMember["salaryType"],
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      <option value="เงินเดือนประจำ">เงินเดือนประจำ (บาท/เดือน)</option>
                      <option value="รายชั่วโมง (60฿/ชม.)">รายชั่วโมง (60 บ./ชม.)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      จำนวนเงินค่าจ้าง (บาท) <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="เช่น 18000"
                      value={newStaff.salaryAmount}
                      onChange={(e) => setNewStaff({ ...newStaff, salaryAmount: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">วันเริ่มงาน</label>
                    <input
                      type="date"
                      value={newStaff.startDate}
                      onChange={(e) => setNewStaff({ ...newStaff, startDate: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/60 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-5 py-2.5 rounded-2xl text-sm font-medium text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl text-sm font-medium bg-primary hover:bg-[var(--color-pastel-red)] text-white shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    บันทึกข้อมูลพนักงาน
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
