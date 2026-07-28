import { useState } from "react"
import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  Plus, Upload, Users, BarChart3, X, Building2, Home,
  FileJson, CheckCircle2, Send, Trash2,
  FolderKanban, AlertCircle, GitCommit, BarChart2,
  PenTool, Box, FileText, Settings2, Layout, Plug, Search, Bell,
  ChevronDown, MoreVertical, Wallet, GitBranch, AlertTriangle, Sun
} from "lucide-react"
import { PROJECT_LIST, getAllProjects } from "../data/projectData"
import type { ProjectListItem } from "../data/projectData"
import bg from "../../assets/bg.png"

// ---------- Modal Backdrop ----------

function ModalBackdrop({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {children}
    </div>
  )
}

// ---------- Create Project Modal ----------

function CreateProjectModal({
  onClose,
  onCreateProject,
}: {
  onClose: () => void;
  onCreateProject: (project: ProjectListItem) => void;
}) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [type, setType] = useState("commercial")

  const typeIcons: Record<string, React.ReactNode> = {
    commercial: <Building2 size={16} />,
    residential: <Home size={16} />,
    infrastructure: <span className="text-sm">🌉</span>,
  }

  const handleSubmit = () => {
    if (!name.trim()) return
    const newProject: ProjectListItem = {
      id: `new-${Date.now()}`,
      name: name.trim(),
      description: description.trim() || `${type.charAt(0).toUpperCase() + type.slice(1)} project`,
      lastUpdated: "Just now",
      status: "Active",
      crew: [{ initials: "ME", name: "You" }],
    }
    onCreateProject(newProject)
    onClose()
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="w-full max-w-lg rounded-xl border border-[#2C2620] bg-[#1A1714] p-6 shadow-2xl animate-fade-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#F4EFE7]">Create New Project</h2>
          <button onClick={onClose} className="text-[#A39A8C] hover:text-[#F4EFE7] transition">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#A39A8C] mb-1.5">Project Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Central Park Tower"
              className="w-full rounded-lg border border-[#3A332B] bg-[#241F1A] px-3 py-2.5 text-sm text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:border-[#C2884A]/50 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#A39A8C] mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief project description..."
              rows={3}
              className="w-full rounded-lg border border-[#3A332B] bg-[#241F1A] px-3 py-2.5 text-sm text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:border-[#C2884A]/50 transition resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#A39A8C] mb-1.5">Project Type</label>
            <div className="grid grid-cols-3 gap-2">
              {["commercial", "residential", "infrastructure"].map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition ${
                    type === t
                      ? "border-[#C2884A]/50 bg-[#C2884A]/10 text-[#C2884A]"
                      : "border-[#3A332B] text-[#A39A8C] hover:bg-[#2C2620]"
                  }`}
                >
                  {typeIcons[t]}
                  <span className="capitalize">{t}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#2C2620]">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#3A332B] py-2.5 text-sm font-medium text-[#A39A8C] hover:bg-[#2C2620] transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="flex-1 rounded-lg bg-[#C2884A] py-2.5 text-sm font-semibold text-[#2A1B0C] transition hover:bg-[#D09555] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Create Project
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

// ---------- Import Blueprints Modal ----------

function ImportBlueprintsModal({ onClose }: { onClose: () => void }) {
  const [selectedProject, setSelectedProject] = useState("1")
  const [fileName, setFileName] = useState<string | null>(null)
  const [imported, setImported] = useState(false)
  const [dragging, setDragging] = useState(false)

  const handleFile = (file: File) => {
    setFileName(file.name)
    setImported(false)
  }

  const handleImport = () => {
    if (!fileName) return
    setImported(true)
    setTimeout(() => onClose(), 1500)
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="w-full max-w-lg rounded-xl border border-[#2C2620] bg-[#1A1714] p-6 shadow-2xl animate-fade-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#F4EFE7]">Import Blueprints</h2>
          <button onClick={onClose} className="text-[#A39A8C] hover:text-[#F4EFE7] transition">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#A39A8C] mb-1.5">Target Project</label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full rounded-lg border border-[#3A332B] bg-[#241F1A] px-3 py-2.5 text-sm text-[#F4EFE7] focus:outline-none focus:border-[#C2884A]/50 transition"
            >
              {PROJECT_LIST.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0])
            }}
            className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed py-10 transition ${
              dragging
                ? "border-[#C2884A] bg-[#C2884A]/5"
                : fileName
                  ? "border-[#6D8B5A]/50 bg-[#6D8B5A]/5"
                  : "border-[#3A332B] hover:border-[#5C5347]"
            }`}
          >
            {imported ? (
              <div className="flex flex-col items-center gap-2">
                <CheckCircle2 size={32} className="text-[#6D8B5A]" />
                <span className="text-sm font-medium text-[#6D8B5A]">Blueprint imported successfully!</span>
              </div>
            ) : fileName ? (
              <div className="flex flex-col items-center gap-2">
                <FileJson size={28} className="text-[#C2884A]" />
                <span className="text-sm text-[#F4EFE7]">{fileName}</span>
                <button onClick={() => setFileName(null)} className="text-xs text-[#A39A8C] hover:text-[#F4EFE7] transition">
                  Remove
                </button>
              </div>
            ) : (
              <>
                <Upload size={28} className="mb-2 text-[#5C5347]" />
                <span className="text-sm text-[#A39A8C]">Drop your blueprint file here</span>
                <span className="text-xs text-[#5C5347] mt-1">Supports .json, .dwg, .ifc files</span>
              </>
            )}
            <input
              type="file"
              accept=".json,.dwg,.ifc"
              onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#2C2620]">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#3A332B] py-2.5 text-sm font-medium text-[#A39A8C] hover:bg-[#2C2620] transition"
          >
            Cancel
          </button>
          <button
            onClick={handleImport}
            disabled={!fileName || imported}
            className="flex-1 rounded-lg bg-[#C2884A] py-2.5 text-sm font-semibold text-[#2A1B0C] transition hover:bg-[#D09555] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {imported ? "Imported ✓" : "Import Blueprint"}
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

// ---------- Invite Team Modal ----------

function InviteTeamModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("Engineer")
  const [invitedMembers, setInvitedMembers] = useState<{ email: string; role: string }[]>([])
  const [sending, setSending] = useState(false)

  const handleInvite = () => {
    if (!email.trim() || !email.includes("@")) return
    setSending(true)
    setTimeout(() => {
      setInvitedMembers((prev) => [...prev, { email: email.trim(), role }])
      setEmail("")
      setSending(false)
    }, 600)
  }

  const handleRemove = (index: number) => {
    setInvitedMembers((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="w-full max-w-lg rounded-xl border border-[#2C2620] bg-[#1A1714] p-6 shadow-2xl animate-fade-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#F4EFE7]">Invite Team Members</h2>
          <button onClick={onClose} className="text-[#A39A8C] hover:text-[#F4EFE7] transition">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex gap-2">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleInvite(); }}
                placeholder="colleague@company.com"
                className="w-full rounded-lg border border-[#3A332B] bg-[#241F1A] px-3 py-2.5 text-sm text-[#F4EFE7] placeholder-[#5C5347] focus:outline-none focus:border-[#C2884A]/50 transition"
              />
            </div>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="rounded-lg border border-[#3A332B] bg-[#241F1A] px-2 py-2.5 text-xs text-[#F4EFE7] focus:outline-none focus:border-[#C2884A]/50 transition"
            >
              {["Engineer", "Foreman", "Architect", "Inspector", "Contractor", "Safety Officer"].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <button
              onClick={handleInvite}
              disabled={!email.trim() || sending}
              className="flex items-center gap-1.5 rounded-lg bg-[#C2884A] px-4 py-2.5 text-xs font-semibold text-[#2A1B0C] transition hover:bg-[#D09555] disabled:opacity-40 shrink-0"
            >
              {sending ? (
                <div className="w-3 h-3 border-2 border-[#2A1B0C] border-t-transparent rounded-full animate-spin" />
              ) : (
                <Send size={13} />
              )}
              Invite
            </button>
          </div>

          {invitedMembers.length > 0 && (
            <div className="rounded-lg border border-[#2C2620] bg-[#241F1A]/50 divide-y divide-[#2C2620]">
              <div className="px-3 py-2 text-[10px] font-semibold text-[#A39A8C] uppercase tracking-wider">
                Invited ({invitedMembers.length})
              </div>
              {invitedMembers.map((member, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6 h-6 rounded-full bg-[#C2884A]/15 flex items-center justify-center text-[10px] font-medium text-[#C2884A] shrink-0">
                      {member.email.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#F4EFE7] truncate">{member.email}</div>
                      <div className="text-[10px] text-[#5C5347]">{member.role} · Pending</div>
                    </div>
                  </div>
                  <button onClick={() => handleRemove(i)} className="text-[#5C5347] hover:text-[#B55442] transition">
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {invitedMembers.length === 0 && (
            <div className="flex flex-col items-center py-8 text-center">
              <Users size={28} className="mb-2 text-[#5C5347]" />
              <span className="text-sm text-[#A39A8C]">No invitations sent yet</span>
              <span className="text-xs text-[#5C5347] mt-1">Enter an email and role to invite a team member</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#2C2620]">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#3A332B] py-2.5 text-sm font-medium text-[#A39A8C] hover:bg-[#2C2620] transition"
          >
            Done
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

// ---------- View Reports Panel ----------

function ViewReportsModal({ onClose }: { onClose: () => void }) {
  const allProjects = getAllProjects()

  const totalIssues = allProjects.reduce((sum, p) => sum + p.issues.length, 0)
  const totalResolved = allProjects.reduce((sum, p) => sum + p.issues.filter((i) => i.status === "resolved").length, 0)
  const totalWorkers = allProjects.reduce((sum, p) => sum + p.workers.length, 0)
  const avgProgress = Math.round(allProjects.reduce((sum, p) => sum + p.progress, 0) / allProjects.length)

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="w-full max-w-2xl rounded-xl border border-[#2C2620] bg-[#1A1714] p-6 shadow-2xl animate-fade-up max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-[#F4EFE7]">Project Reports</h2>
          <button onClick={onClose} className="text-[#A39A8C] hover:text-[#F4EFE7] transition">
            <X size={20} />
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {[
            { label: "Total Issues", value: totalIssues, color: "text-[#D79B5B]" },
            { label: "Resolved", value: totalResolved, color: "text-[#6D8B5A]" },
            { label: "Workers", value: totalWorkers, color: "text-[#4F8A8B]" },
            { label: "Avg. Progress", value: `${avgProgress}%`, color: "text-[#C2884A]" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg border border-[#2C2620] bg-[#241F1A] p-3 text-center">
              <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-[10px] text-[#A39A8C] mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Per-project breakdown */}
        <div className="space-y-4">
          {allProjects.map((project) => {
            const openCount = project.issues.filter((i) => i.status === "open").length
            const inProgressCount = project.issues.filter((i) => i.status === "in_progress").length
            const resolvedCount = project.issues.filter((i) => i.status === "resolved").length

            return (
              <div key={project._id} className="rounded-lg border border-[#2C2620] bg-[#241F1A] p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-[#F4EFE7]">{project.projectName}</h3>
                  <span className="text-xs font-medium text-[#C2884A]">{project.progress}%</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 rounded-full bg-[#312922] overflow-hidden mb-3">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C2884A] to-[#D79B5B] transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>

                {/* Issue bar chart */}
                <div className="flex items-end gap-1.5 h-14 mb-2">
                  {[
                    { label: "Open", count: openCount, color: "bg-[#B55442]" },
                    { label: "In Progress", count: inProgressCount, color: "bg-[#D4A04D]" },
                    { label: "Resolved", count: resolvedCount, color: "bg-[#6D8B5A]" },
                  ].map(({ label, count, color }) => (
                    <div key={label} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={`w-full rounded-t ${color} transition-all`}
                        style={{
                          height: `${Math.max(count / Math.max(project.issues.length, 1) * 100, 8)}%`,
                          minHeight: "4px",
                        }}
                      />
                      <span className="text-[9px] text-[#5C5347]">{count}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-1.5">
                  {[
                    { label: "Open", color: "bg-[#B55442]" },
                    { label: "In Progress", color: "bg-[#D4A04D]" },
                    { label: "Resolved", color: "bg-[#6D8B5A]" },
                  ].map(({ label, color }) => (
                    <div key={label} className="flex-1 flex items-center justify-center gap-1">
                      <div className={`w-1.5 h-1.5 rounded-full ${color}`} />
                      <span className="text-[9px] text-[#5C5347]">{label}</span>
                    </div>
                  ))}
                </div>

                {/* Workers */}
                <div className="mt-3 pt-3 border-t border-[#2C2620] flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {project.workers.slice(0, 4).map((w) => (
                      <div
                        key={w.worker._id}
                        className="w-5 h-5 rounded-full bg-[#332C24] border border-[#1A1714] flex items-center justify-center text-[8px] text-[#F4EFE7]"
                        title={w.worker.username}
                      >
                        {w.worker.username.split(" ").map((n) => n[0]).join("")}
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] text-[#5C5347]">{project.workers.length} team members</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex items-center gap-3 mt-6 pt-4 border-t border-[#2C2620]">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#3A332B] py-2.5 text-sm font-medium text-[#A39A8C] hover:bg-[#2C2620] transition"
          >
            Close
          </button>
        </div>
      </div>
    </ModalBackdrop>
  )
}

// ============================================================
// Dashboard
// ============================================================

export default function Dashboard() {
  const { user, logout } = useAuth()
  const [projects, setProjects] = useState<ProjectListItem[]>(PROJECT_LIST)
  const [activeModal, setActiveModal] = useState<
    null | "createProject" | "importBlueprints" | "inviteTeam" | "viewReports"
  >(null)
  const [toast, setToast] = useState<string | null>(null)
  const [actionsOpen, setActionsOpen] = useState(false)

  if (!user) return null

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }

  const handleCreateProject = (project: ProjectListItem) => {
    setProjects((prev) => [...prev, project])
    showToast(`"${project.name}" project created successfully!`)
  }

  const allProjects = getAllProjects()
  const allIssues = allProjects.flatMap(p => p.issues)
  
  const highIssues = allIssues.filter(i => i.priority === "high").length
  const mediumIssues = allIssues.filter(i => i.priority === "medium").length
  const lowIssues = allIssues.filter(i => i.priority === "low").length
  const resolvedIssues = allIssues.filter(i => i.status === "resolved").length
  const openIssues = allIssues.filter(i => i.status !== "resolved")
  
  const teamMembers = Array.from(new Set(allProjects.flatMap(p => p.workers.map(w => w.worker.username))))

  const avatarColors = ["#F5A623", "#3B82F6", "#10B981", "#8B5CF6", "#EF4444"]
  const getAvatarColor = (name: string) => avatarColors[name.length % avatarColors.length]
  const getInitials = (name: string) => name.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()

  return (
    <div className="flex h-screen bg-[#F4F5F7] overflow-hidden text-[#1A1A2E] font-sans">
      
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-2 bg-white border border-[#E5E7EB] rounded-lg px-4 py-2.5 text-sm text-gray-900 shadow-sm animate-fade-up">
          <CheckCircle2 size={16} className="text-[#10B981]" />
          {toast}
        </div>
      )}

      {/* LEFT SIDEBAR */}
      <aside className="w-[240px] flex-shrink-0 bg-white border-r border-[#E5E7EB] flex flex-col justify-between h-full z-20 relative">
        <div>
          <div className="h-[67px] flex items-center px-6 border-b border-transparent">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#F5A623] flex items-center justify-center text-white font-bold text-xl">
                C
              </div>
              <span className="font-bold text-xl tracking-tight">Chisel</span>
            </div>
          </div>
          
          <div className="px-4 py-6 overflow-y-auto space-y-8">
            <div>
              <div className="px-3 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Workspace</div>
              <nav className="space-y-1">
                <a href="#" className="flex items-center gap-3 px-3 py-2 bg-[#FFF4E0] text-[#F5A623] rounded-md font-medium text-sm">
                  <Layout size={18} />
                  Dashboard
                </a>
                <a href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <FolderKanban size={18} />
                  Projects
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors flex-1 justify-between">
                  <div className="flex items-center gap-3">
                    <AlertCircle size={18} />
                    Issues
                  </div>
                  <span className="bg-[#FFF4E0] text-[#F5A623] text-xs py-0.5 px-2 rounded-full font-bold">{openIssues.length}</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors flex-1 justify-between">
                  <div className="flex items-center gap-3">
                    <GitCommit size={18} />
                    Changes
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-xs py-0.5 px-2 rounded-full font-bold">128</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors flex-1 justify-between">
                  <div className="flex items-center gap-3">
                    <Users size={18} />
                    Teams
                  </div>
                  <span className="bg-[#FFF4E0] text-[#F5A623] text-xs py-0.5 px-2 rounded-full font-bold">{teamMembers.length}</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <BarChart2 size={18} />
                  Analytics
                </a>
              </nav>
            </div>
            
            <div>
              <div className="px-3 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Tools</div>
              <nav className="space-y-1">
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <PenTool size={18} />
                  Drawings
                </a>
                <a href="/floorplan" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <Box size={18} />
                  3D Viewer
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <FileText size={18} />
                  Reports
                </a>
              </nav>
            </div>
            
            <div>
              <div className="px-3 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-widest">Config</div>
              <nav className="space-y-1">
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <Settings2 size={18} />
                  Settings
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <Layout size={18} />
                  Templates
                </a>
                <a href="#" className="flex items-center gap-3 px-3 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-md font-medium text-sm transition-colors">
                  <Plug size={18} />
                  Integrations
                </a>
              </nav>
            </div>
          </div>
        </div>
        
        <div className="p-4 border-t border-[#E5E7EB]">
          <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer group" onClick={logout}>
            <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center text-gray-600 font-bold border border-gray-300">
              {getInitials(user.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate hover:text-red-500 group-hover:text-red-500 transition">Logout</p>
            </div>
            <ChevronDown size={16} className="text-gray-400" />
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col h-full min-w-0 bg-[#F4F5F7] overflow-hidden">
        
        <header className="h-[67px] flex-shrink-0 flex items-center justify-between px-8 bg-white border-b border-[#E5E7EB]">
          <div className="flex items-center text-sm font-medium text-gray-500">
            <span>Projects</span>
            <span className="mx-2">›</span>
            <span className="text-gray-900">Skyline Towers</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="w-64 bg-gray-100 border-none rounded-full py-1.5 pl-9 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-[#F5A623]/50"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 border border-gray-200 rounded px-1.5">⌘K</div>
            </div>
            <div className="relative cursor-pointer text-gray-600 hover:text-gray-900">
              <Bell size={20} />
              <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#F5A623] text-white text-[9px] font-bold flex items-center justify-center rounded-full border-2 border-white">2</div>
            </div>
            <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              {getInitials(user.name)}
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-8">
          
          <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-6 mb-6">
            <div className="flex justify-between items-start mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-[28px] font-bold text-gray-900">Skyline Towers</h1>
                  <span className="bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 text-xs font-medium px-2.5 py-0.5 rounded-full">Active</span>
                </div>
                <p className="text-gray-500 text-sm max-w-xl mb-6">
                  Residential complex with 3 towers, clubhouse and basement parking.
                </p>
                
                <div className="flex items-center gap-8 text-sm">
                  <div>
                    <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider">Project Code</div>
                    <div className="font-semibold text-gray-900">ST-2024</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider">Start Date</div>
                    <div className="font-semibold text-gray-900">12 Jan 2024</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider">Target Date</div>
                    <div className="font-semibold text-gray-900">30 Dec 2025</div>
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider">Progress</div>
                    <div className="flex items-center gap-3">
                      <div className="font-semibold text-gray-900">42%</div>
                      <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-[#10B981] rounded-full" style={{ width: '42%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-4 shrink-0">
                <div className="flex gap-2">
                  <Link to="/floorplan" className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition">
                    <Box size={16} />
                    3D Viewer
                  </Link>
                  <div className="relative">
                    <button 
                      onClick={() => setActionsOpen(!actionsOpen)}
                      className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-50 transition"
                    >
                      Actions
                      <ChevronDown size={16} />
                    </button>
                    {actionsOpen && (
                      <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30">
                        <button onClick={() => { setActiveModal("createProject"); setActionsOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"><Plus size={14}/> Create Project</button>
                        <button onClick={() => { setActiveModal("importBlueprints"); setActionsOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"><Upload size={14}/> Import Blueprints</button>
                        <button onClick={() => { setActiveModal("inviteTeam"); setActionsOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"><Users size={14}/> Invite Team</button>
                        <button onClick={() => { setActiveModal("viewReports"); setActionsOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"><BarChart3 size={14}/> View Reports</button>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="w-[380px] h-[160px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center border border-gray-200">
                  <div className="text-6xl opacity-50">🏗️</div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-8 border-b border-gray-100 px-1 -mb-6">
              {["Overview", "Issues", "Changes", "Files", "Team", "Settings"].map(tab => (
                <button
                  key={tab}
                  className={`py-4 text-sm font-semibold border-b-2 transition-colors ${
                    tab === "Overview" 
                      ? "border-[#F5A623] text-gray-900" 
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {tab} {tab === "Issues" && <span className="ml-1 bg-gray-100 text-gray-600 text-[10px] px-1.5 py-0.5 rounded-full">12</span>}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-4 gap-4 mb-6 mt-6">
            <div className="bg-white rounded-lg border border-[#E5E7EB] p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="text-gray-900 font-bold text-sm">Issues</div>
                <div className="w-8 h-8 rounded-lg bg-red-50 text-[#EF4444] flex items-center justify-center"><AlertTriangle size={16} /></div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{openIssues.length}</div>
              <div className="text-xs text-gray-500">Open Issues</div>
              <div className="text-xs font-semibold text-[#EF4444] mt-3">4 Overdue</div>
            </div>
            
            <div className="bg-white rounded-lg border border-[#E5E7EB] p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="text-gray-900 font-bold text-sm">Changes</div>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-[#8B5CF6] flex items-center justify-center"><GitBranch size={16} /></div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">128</div>
              <div className="text-xs text-gray-500">Total Changes</div>
              <div className="text-xs font-semibold text-[#10B981] mt-3">+18 This Week</div>
            </div>
            
            <div className="bg-white rounded-lg border border-[#E5E7EB] p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="text-gray-900 font-bold text-sm">Team</div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#3B82F6] flex items-center justify-center"><Users size={16} /></div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{teamMembers.length}</div>
              <div className="text-xs text-gray-500">Members</div>
              <div className="text-xs font-semibold text-[#10B981] mt-3">4 Online</div>
            </div>
            
            <div className="bg-white rounded-lg border border-[#E5E7EB] p-5 shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <div className="text-gray-900 font-bold text-sm">Budget</div>
                <div className="w-8 h-8 rounded-lg bg-green-50 text-[#10B981] flex items-center justify-center"><Wallet size={16} /></div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1 whitespace-nowrap">₹ 2.45Cr</div>
              <div className="text-xs text-gray-500">Total Budget</div>
              <div className="text-xs font-semibold text-[#10B981] mt-3">₹ 1.32Cr Spent</div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] overflow-hidden">
              <div className="flex justify-between items-center p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm">Recent Changes</h3>
                <button className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition">View All</button>
              </div>
              <div className="divide-y divide-gray-100">
                {[
                  { title: "Foundation layout updated", sub: "Drawing updated: foundation_v2.dwg", author: "Arjun Patel", time: "2 hours ago", icon: <PenTool size={14}/>, color: "text-purple-600 bg-purple-50" },
                  { title: "Beam B-12 dimensions changed", sub: "Changed: Beam details in Level 2", author: "Neha Singh", time: "5 hours ago", icon: <GitCommit size={14}/>, color: "text-blue-600 bg-blue-50" },
                  { title: "Column C-8 position modified", sub: "Changed: Column position in Grid 3A", author: "Rahul Mehta", time: "1 day ago", icon: <Box size={14}/>, color: "text-red-500 bg-red-50" },
                  { title: "Electrical routing updated", sub: "Drawing updated: electrical_layout.dwg", author: "Vikram Joshi", time: "2 days ago", icon: <Settings2 size={14}/>, color: "text-green-600 bg-green-50" },
                  { title: "Slab thickness modified", sub: "Changed: Slab S-3 thickness", author: "Neha Singh", time: "2 days ago", icon: <Layout size={14}/>, color: "text-orange-500 bg-orange-50" }
                ].map((change, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 transition cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded flex items-center justify-center ${change.color}`}>
                        {change.icon}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{change.title}</div>
                        <div className="text-xs text-gray-500">{change.sub}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[8px] font-bold" style={{ backgroundColor: `${getAvatarColor(change.author)}20`, color: getAvatarColor(change.author) }}>
                          {getInitials(change.author)}
                        </div>
                        <div className="text-xs text-gray-900 font-medium w-20 truncate">{change.author}</div>
                      </div>
                      <div className="text-xs text-gray-400 w-16 text-right">{change.time}</div>
                      <button className="text-gray-400 hover:text-gray-700"><MoreVertical size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-gray-100 bg-gray-50 text-center">
                <button className="text-xs font-semibold text-gray-600 hover:text-gray-900 transition">View All Changes</button>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] overflow-hidden flex flex-col">
              <div className="flex justify-between items-center p-5 border-b border-gray-100">
                <h3 className="font-bold text-gray-900 text-sm">Project Activity</h3>
                <button className="text-xs font-semibold text-gray-500 bg-white border border-gray-200 rounded-md px-2 py-1 flex items-center gap-1 hover:bg-gray-50">Filter <ChevronDown size={12}/></button>
              </div>
              <div className="flex-1 p-5 relative overflow-hidden">
                <div className="absolute left-7 top-7 bottom-7 w-0.5 bg-gray-100"></div>
                <div className="space-y-6">
                  {[
                    { action: "created an issue", author: "Arjun Patel", target: "#ISS-42 Crack in column C-8", targetBg: "bg-red-50 text-[#EF4444]", time: "2h ago", unread: true },
                    { action: "commented on issue", author: "Neha Singh", target: "#ISS-37 Beam reinforcement mismatch", targetBg: "bg-red-50 text-[#EF4444]", time: "4h ago", unread: true },
                    { action: "uploaded a file", author: "Rahul Mehta", target: "site_progress_25_may.jpg", targetBg: "bg-gray-100 text-gray-600", icon: <FileText size={10} className="mr-1 inline"/>, time: "6h ago", unread: false },
                    { action: "changed status of issue", author: "Vikram Joshi", target: "#ISS-35 Material delay", targetBg: "bg-red-50 text-[#EF4444]", extra: "In Progress → Resolved", time: "1d ago", unread: false },
                    { action: "created a change", author: "Arjun Patel", target: "@ CHG-128 Foundation layout updated", targetBg: "bg-[#FFF4E0] text-[#F5A623]", time: "1d ago", unread: true }
                  ].map((act, i) => (
                    <div key={i} className="flex gap-4 relative z-10">
                      <div className="w-2 h-2 rounded-full mt-2 shrink-0 border border-white" style={{ backgroundColor: act.unread ? '#3B82F6' : '#D1D5DB' }}></div>
                      <div className="w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-[9px] font-bold" style={{ backgroundColor: `${getAvatarColor(act.author)}20`, color: getAvatarColor(act.author) }}>
                        {getInitials(act.author)}
                      </div>
                      <div className="flex-1 min-w-0 pb-1">
                        <div className="text-sm">
                          <span className="font-semibold text-gray-900">{act.author}</span> <span className="text-gray-500">{act.action}</span>
                        </div>
                        <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                          <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${act.targetBg}`}>
                            {act.icon}{act.target}
                          </span>
                          {act.extra && <span className="text-[11px] text-green-600 font-medium">{act.extra}</span>}
                        </div>
                      </div>
                      <div className="text-xs text-gray-400 shrink-0">{act.time}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-3 border-t border-gray-100 bg-gray-50 text-center mt-auto">
                <button className="text-xs font-semibold text-gray-600 hover:text-gray-900 transition">View All Activity</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* RIGHT PANEL */}
      <aside className="w-[280px] flex-shrink-0 bg-white border-l border-[#E5E7EB] overflow-y-auto flex flex-col">
        
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-gray-900 text-sm">Assigned to me</h3>
            <button className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition">View All</button>
          </div>
          <div className="space-y-4">
            {[
              { id: "#ISS-42", title: "Crack in column C-8", priority: "High", time: "Due today", init: "CC" },
              { id: "#ISS-37", title: "Beam reinforcement mismatch", priority: "Medium", time: "Due in 2 days", init: "BM" },
              { id: "#ISS-35", title: "Material delay", priority: "Low", time: "Due in 5 days", init: "MD" },
              { id: "#ISS-29", title: "Water leakage in basement", priority: "High", time: "Due in 7 days", init: "WB" },
            ].map((issue, i) => (
              <div key={i} className="flex gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-[10px] font-bold text-white bg-blue-500" style={{ backgroundColor: getAvatarColor(issue.init) }}>
                  {issue.init}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-bold text-[#F5A623] bg-[#FFF4E0] px-1.5 py-0.5 rounded-full">{issue.id}</span>
                    <span className="text-xs font-semibold text-gray-900 truncate group-hover:text-[#F5A623] transition-colors">{issue.title}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                      issue.priority === 'High' ? 'bg-red-50 text-red-500' :
                      issue.priority === 'Medium' ? 'bg-gray-100 text-gray-600' :
                      'bg-green-50 text-green-600'
                    }`}>{issue.priority}</span>
                    <span className={`text-[10px] ${issue.priority === 'High' ? 'text-red-500' : 'text-gray-500'}`}>{issue.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="p-6 border-b border-gray-100">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-bold text-gray-900 text-sm">Issue Stats</h3>
            <button className="text-xs font-semibold text-gray-500 hover:text-gray-900 transition">View All</button>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-[120px] h-[120px] relative">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                <circle cx="50" cy="50" r="42" fill="transparent" stroke="#E5E7EB" strokeWidth="16" strokeDasharray="264" strokeDashoffset="0" />
                <circle cx="50" cy="50" r="42" fill="transparent" stroke="#10B981" strokeWidth="16" strokeDasharray="264" strokeDashoffset={`${264 - (lowIssues / Math.max(allIssues.length, 1) * 264)}`} />
                <circle cx="50" cy="50" r="42" fill="transparent" stroke="#F5A623" strokeWidth="16" strokeDasharray="264" strokeDashoffset={`${264 - ((lowIssues + mediumIssues) / Math.max(allIssues.length, 1) * 264)}`} />
                <circle cx="50" cy="50" r="42" fill="transparent" stroke="#EF4444" strokeWidth="16" strokeDasharray="264" strokeDashoffset={`${264 - ((lowIssues + mediumIssues + highIssues) / Math.max(allIssues.length, 1) * 264)}`} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-900 leading-none">{allIssues.length}</span>
                <span className="text-[10px] text-gray-500 mt-1">Total</span>
              </div>
            </div>
            
            <div className="space-y-2 flex-1">
              {[
                { label: "High", count: highIssues, pct: `${Math.round(highIssues / Math.max(allIssues.length, 1) * 100)}%`, color: "bg-[#EF4444]" },
                { label: "Medium", count: mediumIssues, pct: `${Math.round(mediumIssues / Math.max(allIssues.length, 1) * 100)}%`, color: "bg-[#F5A623]" },
                { label: "Low", count: lowIssues, pct: `${Math.round(lowIssues / Math.max(allIssues.length, 1) * 100)}%`, color: "bg-[#10B981]" },
                { label: "Resolved", count: resolvedIssues, pct: `${Math.round(resolvedIssues / Math.max(allIssues.length, 1) * 100)}%`, color: "bg-[#6B7280]" },
              ].map(stat => (
                <div key={stat.label} className="flex items-center text-xs">
                  <div className={`w-2 h-2 rounded-full ${stat.color} mr-2`}></div>
                  <span className="text-gray-600 flex-1">{stat.label}</span>
                  <span className="text-gray-900 font-semibold">{stat.count}</span>
                  <span className="text-gray-400 ml-1">({stat.pct})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-bold text-gray-900 text-sm">Weather</h3>
            <span className="bg-gray-100 text-gray-600 text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1 font-bold"><div className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></div> Live</span>
          </div>
          <div className="text-xs text-gray-500 mb-4">Gurugram, India</div>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Sun size={28} className="text-[#F5A623]" />
              <div>
                <div className="text-3xl font-bold text-gray-900 leading-none">32°<span className="text-xl">C</span></div>
                <div className="text-xs text-gray-500 mt-1">Haze</div>
              </div>
            </div>
            <div className="text-[10px] text-gray-500 space-y-1 text-right">
              <div>Humidity <span className="text-gray-900 font-bold ml-2">48%</span></div>
              <div>Wind <span className="text-gray-900 font-bold ml-2">18 km/h</span></div>
              <div>Rain <span className="text-gray-900 font-bold ml-2">0%</span></div>
            </div>
          </div>
          
          <div className="flex justify-between">
            {['Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="flex flex-col items-center">
                <span className="text-[10px] text-gray-500 mb-1">{day}</span>
                <Sun size={12} className="text-[#F5A623] mb-1" />
                <span className="text-[9px] text-gray-900 font-medium">33°/26°</span>
              </div>
            ))}
          </div>
        </div>
        
      </aside>

      {/* Modals */}
      {activeModal === "createProject" && (
        <CreateProjectModal
          onClose={() => setActiveModal(null)}
          onCreateProject={handleCreateProject}
        />
      )}
      {activeModal === "importBlueprints" && (
        <ImportBlueprintsModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === "inviteTeam" && (
        <InviteTeamModal onClose={() => setActiveModal(null)} />
      )}
      {activeModal === "viewReports" && (
        <ViewReportsModal onClose={() => setActiveModal(null)} />
      )}
    </div>
  )
}