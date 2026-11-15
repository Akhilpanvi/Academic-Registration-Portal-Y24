// Academic data (faculty, buckets, courses) is stored in Turso SQL and hydrated after authentication.
export const componentNames = {
  L: "Lecture (L)",
  T: "Tutorial (T)",
  P: "Practical (P)",
  S: "Skill (S)",
};

export let buckets = [];
export let faculty = [];
export const initialSelections = {};

export function hydrateAcademicData({ buckets: nextBuckets, faculty: nextFaculty } = {}) {
  if (Array.isArray(nextBuckets)) buckets = nextBuckets;
  if (Array.isArray(nextFaculty)) faculty = nextFaculty;
}

export function sectionBase(courseCode, employeeId, cluster = "Cluster 2") {
  return sectionFor(courseCode, employeeId, "L", cluster);
}

export function getSubSectionFaculty(courseCode, component, cluster = "Cluster 2") {
  return faculty.filter((f) => Array.isArray(f.components) && f.components.includes(component));
}

export function sectionFor(courseCode, employeeId, component = "L", cluster = "Cluster 2") {
  const num = Number(String(employeeId || "").replace(/\D/g, "")) || 1;
  const isCluster1 = String(cluster).includes("1");
  const secNum = isCluster1 ? ((num % 20) + 1) : ((num % 10) + 51);
  return `S - ${String(secNum).padStart(2, "0")}`;
}
