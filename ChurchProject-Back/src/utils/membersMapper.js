// utils/miembroMapper.js

export function mapMiembroDto(data) {
  return {
    name: data.name,
    lastName: data.lastName,
    dni: data.dni,
    phone: data.phone,
    birthPlace: data.birthPlace,
    birthDate: data.birthDate ? new Date(data.birthDate) : null,
    memberCivilState: data.memberCivilState,
    job: data.job,
    email: data.email,
    membership: data.membership,

    adressStreet: data.adressStreet,
    adressNumber: data.adressNumber,
    adressNeverhood: data.adressNeverhood,
    adressFlat: data.adressFlat,
    adressNumDpto: data.adressNumDpto,

    // convierte "ok" -> true, cualquier otra cosa -> false
    //isBaptized: data.isBaptized?.toLowerCase() === 'ok',
    isBaptized:
      typeof data.isBaptized === "string"
        ? data.isBaptized === "true"
        : data.isBaptized,

    otherChurchName: data.otherChurchName,
    otherChurchAddress: data.otherChurchAddress,
    otherChurchCity: data.otherChurchCity,
    otherChurchProvince: data.otherChurchProvince,
    otherChurchPastor: data.otherChurchPastor,

    notes: data.notes,

    churchId: data.churchId,
    familyGroupId: data.familyGroupId,
    roles: data.roles ?? []
  };
}

