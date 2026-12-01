// HR's selectable Business Units / Sub-BUs for Employee create and import. A Parent BU that has
// Sub-BUs in the list is not selectable on its own — only its Sub-BUs are; a BU without Sub-BUs is
// selectable as is.
export const getSelectableBuOptions = (units = []) => {
  const parentIds = new Set(units.map((u) => u.parentId).filter((p) => p != null).map(String));
  const nameById = new Map(units.map((u) => [String(u.id), u.name]));
  return units
    .filter((u) => !parentIds.has(String(u.id)))
    .map((u) => {
      const parentName = u.parentId != null ? nameById.get(String(u.parentId)) : null;
      return { value: String(u.id), label: parentName ? `${parentName} › ${u.name}` : u.name };
    });
};
