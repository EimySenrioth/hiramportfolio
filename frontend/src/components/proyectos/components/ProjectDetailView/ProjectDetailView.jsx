import { useEffect, useMemo, useState } from 'react';
import {
  getProjectTechDetail,
  prefetchProjectTechnologies,
} from '../../../../services/portfolio.service.js';
import { TechSidebar } from './TechSidebar/TechSidebar.jsx';
import { ProjectMainInfo } from './ProjectMainInfo/ProjectMainInfo.jsx';
import { ProjectSideDetails } from './ProjectSideDetails/ProjectSideDetails.jsx';
import styles from './ProjectDetailView.module.css';

export function ProjectDetailView({ project, onBack }) {
  const primaryTech = useMemo(() => {
    if (!project?.technologies?.length) return null;
    return (
      project.technologies.find((t) => t.isPrimary) || project.technologies[0]
    );
  }, [project]);

  const [selectedTechId, setSelectedTechId] = useState(
    primaryTech?.technology_id || null,
  );
  const [techDetail, setTechDetail] = useState(null);
  const [loadingTech, setLoadingTech] = useState(false);

  const activeTechId = useMemo(() => {
    if (!project?.technologies?.length) return null;
    const exists = project.technologies.some(
      (t) => t.technology_id === selectedTechId,
    );
    return exists ? selectedTechId : primaryTech?.technology_id || null;
  }, [project, selectedTechId, primaryTech]);

  // Carga prioritaria de la primera tecnología + prefetch en segundo plano del resto
  useEffect(() => {
    if (!project || !primaryTech) return undefined;

    let cancelled = false;
    const projectKey = project.id || project.slug || project.project_id;
    const primarySlug = primaryTech.slug || primaryTech.technology_id;

    setSelectedTechId(primaryTech.technology_id);
    setLoadingTech(true);

    getProjectTechDetail(projectKey, primarySlug)
      .then((detail) => {
        if (!cancelled) {
          setTechDetail(detail);
          setLoadingTech(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTechDetail(null);
          setLoadingTech(false);
        }
      });

    // Prefetch en segundo plano para las demás tecnologías (isPrimary: false)
    prefetchProjectTechnologies(project);

    return () => {
      cancelled = true;
    };
  }, [project, primaryTech]);

  // Cambio instantáneo al seleccionar otra tecnología (desde caché o promesa en vuelo)
  const handleSelectTech = (techId) => {
    setSelectedTechId(techId);
    if (!project) return;

    const tech = project.technologies?.find((t) => t.technology_id === techId);
    if (!tech) return;

    const projectKey = project.id || project.slug || project.project_id;
    const slug = tech.slug || tech.technology_id;

    setLoadingTech(true);
    getProjectTechDetail(projectKey, slug)
      .then((detail) => {
        setTechDetail(detail);
        setLoadingTech(false);
      })
      .catch(() => {
        setLoadingTech(false);
      });
  };

  if (!project) return null;

  return (
    <article className={styles.detailView} aria-label={`Detalle del proyecto ${project.title}`}>
      <TechSidebar
        technologies={project.technologies}
        activeId={activeTechId}
        onSelect={handleSelectTech}
      />
      <ProjectMainInfo
        project={project}
        techDetail={techDetail}
        loadingTech={loadingTech}
        onBack={onBack}
      />
      <ProjectSideDetails
        managementItems={project.management_items}
        importantFiles={project.important_files}
      />
    </article>
  );
}
