// DoubtConnect Server-Side Validation & Role Guards (ESM)
// Used by both standalone Node server (server.js) and Vite Dev API middleware (vite.config.ts).

const VALID_AVAILABILITY = new Set(['available', 'available_soon', 'busy', 'offline']);
const VALID_SESSION_STATUSES = new Set(['pending', 'accepted', 'declined', 'in_progress', 'completed', 'cancelled']);

export function validateDoubtPayload(payload = {}) {
  const title = typeof payload.title === 'string' ? payload.title.trim() : '';
  const subject = typeof payload.subject === 'string' ? payload.subject.trim() : '';
  const topic = typeof payload.topic === 'string' ? payload.topic.trim() : '';
  const description = typeof payload.description === 'string' ? payload.description.trim() : '';

  if (title.length < 5 || title.length > 160) {
    return { valid: false, error: 'Question title must be between 5 and 160 characters.' };
  }
  if (!subject) {
    return { valid: false, error: 'Please select a coursework subject.' };
  }
  if (!topic) {
    return { valid: false, error: 'Please specify a coursework topic or concept.' };
  }
  if (description.length < 10 || description.length > 2000) {
    return { valid: false, error: 'Problem description must be between 10 and 2000 characters.' };
  }

  return {
    valid: true,
    sanitized: {
      title,
      subject,
      topic,
      description,
    },
  };
}

export function validateRequestAction({ action, requesterRole, currentStatus } = {}) {
  if (!['create', 'accept', 'decline', 'cancel', 'resolve'].includes(action)) {
    return { valid: false, statusCode: 400, error: `Unsupported request action: "${action}".` };
  }

  if ((action === 'accept' || action === 'decline') && requesterRole !== 'helper') {
    return {
      valid: false,
      statusCode: 403,
      error: 'FORBIDDEN: Only Helper Mode users can accept or decline help requests.',
    };
  }

  if ((action === 'create' || action === 'cancel' || action === 'resolve') && requesterRole !== 'student') {
    return {
      valid: false,
      statusCode: 403,
      error: 'FORBIDDEN: Student Mode required to create, cancel, or resolve student requests.',
    };
  }

  if (action === 'cancel' && currentStatus && ['resolved', 'declined', 'cancelled'].includes(currentStatus)) {
    return {
      valid: false,
      statusCode: 400,
      error: `Cannot cancel a request that is already "${currentStatus}".`,
    };
  }

  if ((action === 'accept' || action === 'decline') && currentStatus && !['pending', 'open'].includes(currentStatus)) {
    return {
      valid: false,
      statusCode: 400,
      error: `Cannot ${action} a request with status "${currentStatus}".`,
    };
  }

  return { valid: true, statusCode: 200 };
}

export function validateSessionTransition({ status, currentStatus, requesterRole } = {}) {
  if (!VALID_SESSION_STATUSES.has(status)) {
    return { valid: false, statusCode: 400, error: `Invalid session status "${status}".` };
  }

  if ((status === 'accepted' || status === 'declined') && requesterRole !== 'helper') {
    return {
      valid: false,
      statusCode: 403,
      error: 'FORBIDDEN: Helper Mode required to accept or decline scheduled sessions.',
    };
  }

  if (status === 'in_progress' && currentStatus && !['accepted', 'in_progress'].includes(currentStatus)) {
    return {
      valid: false,
      statusCode: 400,
      error: `Session cannot be joined while status is "${currentStatus}". It must be accepted first.`,
    };
  }

  return { valid: true, statusCode: 200 };
}

export function validateAvailabilityUpdate({ helperId, availabilityStatus, requesterRole } = {}) {
  if (requesterRole !== 'helper') {
    return {
      valid: false,
      statusCode: 403,
      error: 'FORBIDDEN: Helper Mode required to manage availability.',
    };
  }

  if (!helperId || typeof helperId !== 'string') {
    return { valid: false, statusCode: 400, error: 'Missing valid helperId.' };
  }

  if (!VALID_AVAILABILITY.has(availabilityStatus)) {
    return {
      valid: false,
      statusCode: 400,
      error: `Invalid availability status "${availabilityStatus}".`,
    };
  }

  return { valid: true, statusCode: 200 };
}
