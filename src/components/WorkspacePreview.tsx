import {
  ArrowRight,
  Landmark,
  Leaf,
  ShieldCheck,
  Store,
  Users,
} from 'lucide-react'
import { useContent } from '../hooks/useContent'
import { bcgScreenshots } from '../content/project-assets'
import { bcgArchitecture } from '../content/project-architectures'
import { ProjectGallery } from './ProjectGallery'
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram'

const roleIcons = [Users, Store, Landmark, ShieldCheck]

export function WorkspacePreview() {
  const { locale } = useContent()
  return (
    <ProjectGallery
      screenshots={bcgScreenshots}
      projectName="BCG Platform"
      note={
        locale === 'th'
          ? 'บันทึกจากสภาพแวดล้อมพัฒนา · บางหน้ามีข้อมูลตัวอย่างสำหรับทดสอบระบบ'
          : 'Captured in the development environment · Some screens include test data.'
      }
    >
      <WorkspaceOverview />
    </ProjectGallery>
  )
}

function WorkspaceOverview() {
  const { workspace } = useContent()
  return (
    <div className="bcg-overview">
      <div className="bcg-overview-heading">
        <span className="bcg-symbol" aria-hidden="true">
          <Leaf size={28} />
        </span>
        <div>
          <p className="bcg-label">{workspace.label}</p>
          <h3>{workspace.name}</h3>
          <p>{workspace.description}</p>
        </div>
      </div>
      <div className="bcg-role-grid">
        {workspace.roles.map((role, index) => {
          const RoleIcon = roleIcons[index] ?? Users
          return (
            <div className="bcg-role" key={role.id}>
              <RoleIcon size={24} aria-hidden="true" />
              <h4>{role.title}</h4>
              <p>{role.description}</p>
            </div>
          )
        })}
      </div>
      <ol className="bcg-flow">
        {workspace.flow.map((step, index) => (
          <li key={step}>
            <span className="bcg-flow-number">0{index + 1}</span>
            <span>{step}</span>
            {index < workspace.flow.length - 1 && (
              <ArrowRight size={18} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      <p className="bcg-overview-note">{workspace.note}</p>
    </div>
  )
}

export function ArchitecturePreview() {
  const { featuredProject } = useContent()
  return (
    <div className="featured-arch-shell">
      <ProjectArchitectureDiagram
        architecture={bcgArchitecture}
        projectName={featuredProject.title}
      />
    </div>
  )
}
