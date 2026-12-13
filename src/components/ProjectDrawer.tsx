import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Building2,
  Calendar,
  CheckCircle2,
  Layers,
  Play,
  BookOpen,
  Search,
  Plus,
  Trash2,
  Clock,
  Users,
  ArrowLeft,
  ArrowRight,
  Stethoscope,
  PackageCheck,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/resumeData';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  initialTab: 'study' | 'demo';
  onClose: () => void;
  onSwitchProject: (project: ProjectItem) => void;
}

/* ---------- Mini Sandbox 1: ERP Workflow Module ---------- */
const ErpSandbox: React.FC = () => {
  type OrderStatus = 'Approved' | 'Pending' | 'In Review';
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | OrderStatus>('All');
  const [orders, setOrders] = useState<
    { id: string; dept: string; item: string; qty: number; status: OrderStatus }[]
  >([
    { id: 'ERP-4021', dept: 'Procurement', item: 'Raw Aluminum Stock', qty: 420, status: 'Approved' },
    { id: 'ERP-4022', dept: 'Inventory', item: 'Packaging Units (Box)', qty: 1200, status: 'Pending' },
    { id: 'ERP-4023', dept: 'Operations', item: 'Assembly Hardware Kit', qty: 165, status: 'In Review' },
    { id: 'ERP-4024', dept: 'Logistics', item: 'Dispatch Pallet Batch', qty: 80, status: 'Pending' },
  ]);

  const cycleStatus = (id: string) => {
    const order: OrderStatus[] = ['Pending', 'In Review', 'Approved'];
    setOrders((prev) =>
      prev.map((row) =>
        row.id === id
          ? { ...row, status: order[(order.indexOf(row.status) + 1) % order.length] }
          : row
      )
    );
  };

  const filtered = orders.filter((o) => {
    const matchQ =
      o.id.toLowerCase().includes(query.toLowerCase()) ||
      o.item.toLowerCase().includes(query.toLowerCase()) ||
      o.dept.toLowerCase().includes(query.toLowerCase());
    const matchS = statusFilter === 'All' || o.status === statusFilter;
    return matchQ && matchS;
  });

  const approvedCount = orders.filter((o) => o.status === 'Approved').length;
  const pendingCount = orders.filter((o) => o.status !== 'Approved').length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Workflows', value: orders.length },
          { label: 'Approved', value: approvedCount },
          { label: 'Action Needed', value: pendingCount },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border p-3.5"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--ink-muted)' }}>
              {kpi.label}
            </p>
            <p className="mt-1 font-display text-2xl font-bold tabular-nums">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div
          className="flex flex-1 min-w-[180px] items-center gap-2 rounded-xl border px-3 py-2"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <Search className="h-3.5 w-3.5 opacity-60" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search order ID, department, item..."
            className="w-full bg-transparent text-xs outline-none placeholder:opacity-60"
          />
        </div>
        {(['All', 'Pending', 'In Review', 'Approved'] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className="rounded-lg border px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.1em] cursor-pointer transition-colors"
            style={{
              borderColor: statusFilter === st ? 'var(--accent)' : 'var(--border-hairline)',
              backgroundColor: statusFilter === st ? 'var(--accent-soft)' : 'var(--bg-surface)',
              color: statusFilter === st ? 'var(--accent)' : 'var(--ink-secondary)',
            }}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border" style={{ borderColor: 'var(--border-hairline)' }}>
        <table className="w-full text-left text-xs">
          <thead
            className="border-b font-mono text-[10px] uppercase tracking-[0.12em]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--ink-muted)',
            }}
          >
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3 text-right">Status (Click)</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
            {filtered.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-[var(--bg-surface)]">
                <td className="px-4 py-3 font-mono font-medium" style={{ color: 'var(--accent)' }}>
                  {row.id}
                </td>
                <td className="px-4 py-3" style={{ color: 'var(--ink-secondary)' }}>
                  {row.dept}
                </td>
                <td className="px-4 py-3 font-medium">{row.item}</td>
                <td className="px-4 py-3 font-mono tabular-nums">{row.qty}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => cycleStatus(row.id)}
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer transition-all hover:scale-105"
                    style={{
                      borderColor:
                        row.status === 'Approved' ? 'var(--status-live)' : 'var(--accent)',
                      color:
                        row.status === 'Approved' ? 'var(--status-live)' : 'var(--accent)',
                      backgroundColor:
                        row.status === 'Approved'
                          ? 'var(--status-live-soft)'
                          : 'var(--accent-soft)',
                    }}
                  >
                    <PackageCheck className="h-3 w-3" />
                    {row.status}
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center font-mono text-xs opacity-60">
                  No ERP records match &ldquo;{query}&rdquo;.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
        Tip: Click any workflow status pill to test live state transitions mimicking REST PATCH updates.
      </p>
    </div>
  );
};

/* ---------- Mini Sandbox 2: Hospital Appointment Booking ---------- */
const HospitalSandbox: React.FC = () => {
  const doctors = [
    { name: 'Dr. A. Mehta', dept: 'Cardiology' },
    { name: 'Dr. P. Sharma', dept: 'Orthopedics' },
    { name: 'Dr. R. Verma', dept: 'General Medicine' },
  ];
  const slots = ['09:30 AM', '11:00 AM', '02:15 PM', '04:00 PM'];

  const [patientName, setPatientName] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(doctors[0].name);
  const [selectedSlot, setSelectedSlot] = useState(slots[1]);
  const [appointments, setAppointments] = useState([
    { id: 1, patient: 'Ananya Gupta', doctor: 'Dr. A. Mehta', slot: '09:30 AM', checkedIn: true },
    { id: 2, patient: 'Rohan Malhotra', doctor: 'Dr. P. Sharma', slot: '02:15 PM', checkedIn: false },
  ]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    setAppointments((prev) => [
      {
        id: Date.now(),
        patient: patientName.trim(),
        doctor: selectedDoctor,
        slot: selectedSlot,
        checkedIn: false,
      },
      ...prev,
    ]);
    setPatientName('');
  };

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleBook}
        className="space-y-3 rounded-xl border p-4"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
          <Stethoscope className="h-3.5 w-3.5" />
          <span>Book New Appointment (CRUD Demo)</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Patient full name (e.g. Kabir Nair)"
            className="rounded-lg border px-3 py-2 text-xs outline-none focus:border-[var(--accent)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          />
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="rounded-lg border px-3 py-2 text-xs outline-none focus:border-[var(--accent)]"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-canvas)',
            }}
          >
            {doctors.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name} · {d.dept}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {slots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] cursor-pointer"
                style={{
                  borderColor: selectedSlot === slot ? 'var(--accent)' : 'var(--border-hairline)',
                  backgroundColor: selectedSlot === slot ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                  color: selectedSlot === slot ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                <Clock className="h-2.5 w-2.5" />
                {slot}
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] cursor-pointer"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--btn-ink)' }}
          >
            <Plus className="h-3.5 w-3.5" />
            Schedule
          </button>
        </div>
      </form>

      <div className="space-y-2">
        {appointments.map((apt) => (
          <div
            key={apt.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <div>
              <p className="text-xs font-semibold">{apt.patient}</p>
              <p className="mt-0.5 font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                {apt.doctor} · {apt.slot}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setAppointments((prev) =>
                    prev.map((a) => (a.id === apt.id ? { ...a, checkedIn: !a.checkedIn } : a))
                  )
                }
                className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer"
                style={{
                  borderColor: apt.checkedIn ? 'var(--status-live)' : 'var(--accent)',
                  color: apt.checkedIn ? 'var(--status-live)' : 'var(--accent)',
                  backgroundColor: apt.checkedIn ? 'var(--status-live-soft)' : 'var(--accent-soft)',
                }}
              >
                {apt.checkedIn ? 'Checked In' : 'Scheduled'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setAppointments((prev) => prev.filter((a) => a.id !== apt.id))
                }
                aria-label="Cancel appointment"
                className="rounded-lg border p-1.5 opacity-60 transition-opacity hover:opacity-100 cursor-pointer"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------- Mini Sandbox 3: Employee Attendance Tracker ---------- */
const EmployeeSandbox: React.FC = () => {
  type Attendance = 'Present' | 'Remote' | 'On Leave';
  const [search, setSearch] = useState('');
  const [employees, setEmployees] = useState<
    { id: string; name: string; dept: string; status: Attendance }[]
  >([
    { id: 'EMP-101', name: 'Neha Kulkarni', dept: 'Engineering', status: 'Present' },
    { id: 'EMP-102', name: 'Arjun Singh', dept: 'Design', status: 'Remote' },
    { id: 'EMP-103', name: 'Priya Menon', dept: 'QA Testing', status: 'Present' },
    { id: 'EMP-104', name: 'Vikram Joshi', dept: 'Operations', status: 'On Leave' },
  ]);

  const toggleAttendance = (id: string) => {
    const order: Attendance[] = ['Present', 'Remote', 'On Leave'];
    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === id
          ? { ...emp, status: order[(order.indexOf(emp.status) + 1) % order.length] }
          : emp
      )
    );
  };

  const filtered = employees.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.dept.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = employees.filter((e) => e.status !== 'On Leave').length;
  const rate = Math.round((activeCount / employees.length) * 100);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
          <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>Team Size</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">{employees.length}</p>
        </div>
        <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
          <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>Active Today</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums">{activeCount}</p>
        </div>
        <div className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}>
          <p className="font-mono text-[10px] uppercase" style={{ color: 'var(--ink-muted)' }}>Attendance Rate</p>
          <p className="mt-1 font-display text-2xl font-bold tabular-nums" style={{ color: 'var(--accent)' }}>{rate}%</p>
        </div>
      </div>

      <div
        className="flex items-center gap-2 rounded-xl border px-3 py-2"
        style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
      >
        <Search className="h-3.5 w-3.5 opacity-60" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter employees by name or department..."
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-60"
        />
      </div>

      <div className="space-y-2">
        {filtered.map((emp) => (
          <div
            key={emp.id}
            className="flex items-center justify-between rounded-xl border px-4 py-3"
            style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-[10px] font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                {emp.name
                  .split(' ')
                  .map((p) => p[0])
                  .join('')}
              </span>
              <div>
                <p className="text-xs font-semibold">{emp.name}</p>
                <p className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                  {emp.id} · {emp.dept}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleAttendance(emp.id)}
              className="inline-flex items-center gap-1 rounded-full border px-3 py-1 font-mono text-[10px] uppercase cursor-pointer transition-transform hover:scale-105"
              style={{
                borderColor:
                  emp.status === 'Present'
                    ? 'var(--status-live)'
                    : emp.status === 'Remote'
                      ? 'var(--accent)'
                      : 'var(--border-strong)',
                color:
                  emp.status === 'Present'
                    ? 'var(--status-live)'
                    : emp.status === 'Remote'
                      ? 'var(--accent)'
                      : 'var(--ink-muted)',
              }}
            >
              <Users className="h-2.5 w-2.5" />
              {emp.status}
            </button>
          </div>
        ))}
      </div>
      <p className="font-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
        Tip: Click any employee&apos;s badge to toggle Present / Remote / On Leave and watch the attendance rate recalculate.
      </p>
    </div>
  );
};

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({
  project,
  initialTab,
  onClose,
  onSwitchProject,
}) => {
  const [tab, setTab] = useState<'study' | 'demo'>(initialTab);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[85] flex justify-end no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1A1410]/65 backdrop-blur-sm"
          />

          {/* Slide-over panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Top Sticky Header */}
            <div
              className="flex items-center justify-between border-b px-5 py-4 sm:px-8"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                <span style={{ color: 'var(--accent)' }}>CASE {project.index}</span>
                <span style={{ color: 'var(--border-strong)' }}>/</span>
                <span style={{ color: 'var(--ink-muted)' }}>{project.status}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
              <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                  {project.company}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {project.period}
                </span>
              </div>

              <h2
                id="drawer-project-title"
                className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-[-0.03em] sm:text-3xl"
              >
                {project.title}
              </h2>

              {/* Mode Switcher Tabs */}
              <div
                className="mt-6 grid grid-cols-2 gap-1.5 rounded-xl border p-1"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setTab('study')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: tab === 'study' ? 'var(--accent)' : 'transparent',
                    color: tab === 'study' ? 'var(--btn-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Case Study
                </button>
                <button
                  type="button"
                  onClick={() => setTab('demo')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: tab === 'demo' ? 'var(--accent)' : 'transparent',
                    color: tab === 'demo' ? 'var(--btn-ink)' : 'var(--ink-secondary)',
                  }}
                >
                  <Play className="h-3 w-3 fill-current" />
                  Interactive UI Demo
                </button>
              </div>

              {tab === 'study' ? (
                <div className="mt-6 space-y-7">
                  <div className="overflow-hidden rounded-2xl border bg-[#1E1611]" style={{ borderColor: 'var(--border-hairline)' }}>
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="img-warm-grade aspect-[16/10] w-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                      Overview &amp; Responsibilities
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {project.tagline}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {project.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
                          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                      Architecture Breakdown
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {project.architecture.map((arch) => (
                        <div
                          key={arch.layer}
                          className="rounded-xl border p-4"
                          style={{
                            borderColor: 'var(--border-hairline)',
                            backgroundColor: 'var(--bg-surface)',
                          }}
                        >
                          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent)' }}>
                            <Layers className="h-3 w-3" />
                            <span>{arch.layer}</span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                            {arch.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                      Technology Stack
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border px-3 py-1.5 font-mono text-xs"
                          style={{
                            borderColor: 'var(--border-strong)',
                            backgroundColor: 'var(--bg-surface)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-5">
                  <div
                    className="rounded-xl border px-4 py-3 font-mono text-[11px] leading-relaxed"
                    style={{
                      borderColor: 'var(--accent)',
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    Interactive workflow preview simulating{' '}
                    <span className="font-semibold">{project.shortTitle}</span> client state,
                    search/filter &amp; CRUD logic built with sample local data.
                  </div>

                  {project.id === 'erp' && <ErpSandbox />}
                  {project.id === 'hospital' && <HospitalSandbox />}
                  {project.id === 'employee' && <EmployeeSandbox />}
                </div>
              )}
            </div>

            {/* Bottom Prev/Next Navigation */}
            <div
              className="flex items-center justify-between border-t px-5 py-3.5 sm:px-8"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSwitchProject(prevProject)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{prevProject.shortTitle}</span>
                  <span className="sm:hidden">Prev</span>
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSwitchProject(nextProject)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:text-[var(--accent)] cursor-pointer"
                >
                  <span className="hidden sm:inline">{nextProject.shortTitle}</span>
                  <span className="sm:hidden">Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
