export const refundPolicy = {
  title: 'Política de cambios y reembolsos',
  summary: 'Las solicitudes deben enviarse por los canales oficiales. La aprobación depende de la fecha de cancelación, las condiciones del proveedor y la operación del servicio.',
  rules: [
    { window: 'Con más de 72 horas de anticipación', detail: 'Se podrá solicitar cambio de fecha o reembolso, sujeto a costos operativos y condiciones del proveedor.' },
    { window: 'Entre 24 y 72 horas de anticipación', detail: 'Se evaluará el cambio de fecha según disponibilidad. Los reembolsos pueden tener deducciones operativas.' },
    { window: 'Con menos de 24 horas o no presentación', detail: 'No aplica reembolso, salvo que la cancelación sea atribuible al operador.' }
  ],
  exceptions: ['Si el operador cancela por condiciones climáticas o seguridad, se ofrecerá reprogramación o la alternativa informada por el asesor.', 'Los servicios adicionales adquiridos con terceros pueden tener condiciones distintas.'],
  contact: 'Para solicitar un cambio o reembolso, contacta al asesor con tu nombre, fecha del servicio y comprobante de compra.'
};

const englishRefundPolicy = {
  title: 'Changes and refunds policy',
  summary: 'Requests must be sent through official channels. Approval depends on the cancellation date, provider conditions, and service operation.',
  rules: [
    { window: 'More than 72 hours before departure', detail: 'A date change or refund may be requested, subject to operational costs and provider conditions.' },
    { window: 'Between 24 and 72 hours before departure', detail: 'A date change will be assessed based on availability. Refunds may have operational deductions.' },
    { window: 'Less than 24 hours or no-show', detail: 'No refund applies unless cancellation is attributable to the operator.' }
  ],
  exceptions: ['If the operator cancels due to weather or safety, a reschedule or the alternative stated by the advisor will be offered.', 'Extra services purchased from third parties may have different conditions.'],
  contact: 'To request a change or refund, contact your advisor with your name, service date, and proof of purchase.'
};
export const getRefundPolicy = (locale = 'es') => locale === 'en' ? englishRefundPolicy : refundPolicy;
