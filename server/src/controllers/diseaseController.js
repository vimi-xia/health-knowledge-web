import diseases from '../data/diseases.js';

export function listDiseases(req, res) {
  let result = [...diseases];
  const { category, symptom, query } = req.query;

  if (category) {
    result = result.filter((d) => d.category === category);
  }

  if (symptom) {
    const symptoms = symptom.split(',');
    result = result.filter((d) =>
      symptoms.some((s) => d.symptoms.some((ds) => ds.includes(s.trim())))
    );
  }

  if (query) {
    const q = query.toLowerCase();
    result = result.filter(
      (d) =>
        d.name.includes(q) ||
        d.tags.some((t) => t.includes(q)) ||
        d.symptoms.some((s) => s.includes(q)) ||
        d.category.toLowerCase().includes(q)
    );
  }

  res.json(result.map(({ content, ...rest }) => rest));
}

export function getDisease(req, res) {
  const disease = diseases.find((d) => d.id === Number(req.params.id));
  if (!disease) {
    return res.status(404).json({ message: '疾病信息不存在' });
  }
  res.json(disease);
}

export function getAllSymptoms(req, res) {
  const symptomSet = new Set();
  diseases.forEach((d) => d.symptoms.forEach((s) => symptomSet.add(s)));
  const sorted = [...symptomSet].sort();
  res.json(sorted);
}

export function searchBySymptoms(req, res) {
  const { symptoms: symptomList } = req.query;
  if (!symptomList) {
    return res.status(400).json({ message: '请提供症状参数' });
  }

  const inputSymptoms = symptomList.split(',').map((s) => s.trim());
  const scored = diseases.map((d) => {
    const matchCount = inputSymptoms.filter((s) =>
      d.symptoms.some((ds) => ds.includes(s))
    ).length;
    const score = inputSymptoms.length > 0 ? matchCount / inputSymptoms.length : 0;
    return { ...d, matchCount, score };
  });

  const results = scored
    .filter((d) => d.matchCount > 0)
    .sort((a, b) => b.matchCount - a.matchCount);

  res.json(results);
}

export function getCategories(_req, res) {
  const categories = [...new Set(diseases.map((d) => d.category))];
  const result = categories.map((name) => ({
    name,
    count: diseases.filter((d) => d.category === name).length,
    diseases: diseases
      .filter((d) => d.category === name)
      .map((d) => ({ id: d.id, name: d.name, icon: d.icon, color: d.color })),
  }));
  res.json(result);
}
