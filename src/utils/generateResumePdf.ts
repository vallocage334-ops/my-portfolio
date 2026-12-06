import { jsPDF } from 'jspdf';
import type { PortfolioData } from '../data/portfolioData';

export function generateResumePdf(data: PortfolioData): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 48;
  const contentWidth = pageWidth - marginX * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 48) {
      doc.addPage();
      y = 52;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(37, 99, 235);
    doc.text(title.toUpperCase(), marginX, y);
    y += 5;
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 16;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(15, 23, 42);
  doc.text(data.personal.fullName, marginX, y);
  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(51, 65, 85);
  doc.text(`${data.personal.headline}  |  ${data.education.collegeName}`, marginX, y);
  y += 15;

  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  const contactParts = [
    data.contact.email,
    data.contact.githubHandle,
    data.contact.linkedinHandle,
  ].filter(Boolean);
  doc.text(contactParts.join('  •  '), marginX, y);
  y += 24;

  // Profile / Summary
  drawSectionHeading('About');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const summaryLines = doc.splitTextToSize(data.resumeMeta.summaryLine, contentWidth);
  doc.text(summaryLines, marginX, y);
  y += summaryLines.length * 14 + 12;

  // Education
  drawSectionHeading('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(data.education.collegeName, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(data.education.currentYear, pageWidth - marginX, y, { align: 'right' });
  y += 15;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text(data.education.degree, marginX, y);
  y += 18;

  if (data.education.coursework.length > 0) {
    const courseworkText = `Relevant Coursework: ${data.education.coursework.join(', ')}`;
    const courseworkLines = doc.splitTextToSize(courseworkText, contentWidth);
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    doc.text(courseworkLines, marginX, y);
    y += courseworkLines.length * 13 + 8;
  }

  // Technical Skills
  drawSectionHeading('Technical Skills');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  const skillsLine = data.skills.map((s) => s.name).join('  •  ');
  const wrappedSkills = doc.splitTextToSize(skillsLine, contentWidth);
  doc.text(wrappedSkills, marginX, y);
  y += wrappedSkills.length * 14 + 12;

  // Projects
  drawSectionHeading('Projects');
  data.projects.forEach((project) => {
    ensureSpace(60);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(project.title, marginX, y);

    if (project.technologies.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(project.technologies.join(' · '), pageWidth - marginX, y, { align: 'right' });
    } else {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(project.category, pageWidth - marginX, y, { align: 'right' });
    }
    y += 15;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    const descLines = doc.splitTextToSize(project.description, contentWidth);
    doc.text(descLines, marginX, y);
    y += descLines.length * 13 + 6;

    if (project.highlights.length > 0) {
      project.highlights.forEach((highlight) => {
        ensureSpace(16);
        const hLines = doc.splitTextToSize(`•  ${highlight}`, contentWidth - 8);
        doc.setTextColor(51, 65, 85);
        doc.text(hLines, marginX + 6, y);
        y += hLines.length * 13 + 2;
      });
    }
    y += 8;
  });

  doc.save(data.resumeMeta.fileName || 'Syed_Maaz_Resume.pdf');
}
