// Calculate distance between two coordinates using Haversine formula
exports.calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c; // Distance in km
};

// Find nearby resources within radius
exports.findNearby = (resources, userLat, userLon, radiusKm = 10) => {
  return resources.filter(resource => {
    const distance = exports.calculateDistance(
      userLat, userLon,
      resource.latitude, resource.longitude
    );
    return distance <= radiusKm;
  }).map(resource => ({
    ...resource,
    distance: exports.calculateDistance(
      userLat, userLon,
      resource.latitude, resource.longitude
    ).toFixed(2)
  })).sort((a, b) => a.distance - b.distance);
};

// Generate AI first-aid guidance based on emergency type
exports.generateFirstAidGuidance = (emergencyType, description) => {
  const guidanceMap = {
    'accident': '1. Check for danger and ensure safety\n2. Call emergency services immediately\n3. Do not move the patient unless necessary\n4. Check breathing and pulse\n5. Control bleeding with direct pressure\n6. Keep the patient warm and calm\n7. Do not give food or drink',
    'heart_attack': '1. Call emergency services immediately\n2. Have the person sit down and rest\n3. Loosen tight clothing\n4. If prescribed, help them take nitroglycerin\n5. If unconscious and not breathing, begin CPR\n6. Use an AED if available',
    'stroke': '1. Call emergency services immediately\n2. Note the time symptoms started\n3. Have the person lie down on their side\n4. Do not give food or drink\n5. Monitor breathing and consciousness\n6. Be ready to perform CPR if needed',
    'burn': '1. Cool the burn with running water for 20 minutes\n2. Remove jewelry and clothing near burn\n3. Cover with clean, non-fluffy material\n4. Do not use ice, butter, or creams\n5. Seek medical attention for severe burns',
    'snake_bite': '1. Keep the person calm and still\n2. Call emergency services immediately\n3. Immobilize the bitten limb\n4. Do not apply tourniquet or cut the wound\n5. Do not try to suck out venom\n6. Note the snake appearance if possible',
    'unconscious': '1. Check for breathing and pulse\n2. If not breathing, begin CPR immediately\n3. Call emergency services\n4. Place in recovery position if breathing\n5. Monitor until help arrives',
    'bleeding': '1. Apply direct pressure to wound\n2. Elevate injured area if possible\n3. Use clean cloth or bandage\n4. Do not remove first bandage if soaked\n5. Add more layers on top\n6. Seek medical attention if severe'
  };

  return guidanceMap[emergencyType] || guidanceMap['accident'];
};

// Format emergency status for display
exports.formatEmergencyStatus = (status) => {
  const statusMap = {
    'pending': 'Waiting for Response',
    'ambulance_assigned': 'Ambulance Assigned',
    'en_route': 'Ambulance En Route',
    'arrived': 'Ambulance Arrived',
    'patient_onboard': 'Patient Onboard',
    'at_hospital': 'At Hospital',
    'resolved': 'Resolved'
  };
  return statusMap[status] || status;
};

// Generate QR code data for medical ID
exports.generateMedicalID = (user) => {
  return {
    id: user.id,
    name: user.full_name,
    blood_group: user.blood_group,
    allergies: user.allergies,
    medical_conditions: user.medical_conditions,
    emergency_contact: user.phone,
    created_at: new Date().toISOString()
  };
};
