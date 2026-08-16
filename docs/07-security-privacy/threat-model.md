# Modelo de amenazas

## Alcance actual

El alcance actual es un prototipo web orientado al contenido, con enlaces de contacto públicos, formulario definido y sin pago. El prototipo no envía ni almacena datos; la integración de producción, la analítica, el alojamiento y los flujos de datos siguen pendientes.

## Amenazas iniciales

| ID | Amenaza | Tratamiento | Estado |
|---|---|---|---|
| TM-001 | Se publica una afirmación ambiental, de rendimiento, precios, existencias o cobertura sin respaldo. | Revisión de afirmaciones y registro de evidencia antes de publicar. | Abierto |
| TM-002 | Se reutiliza una imagen o contenido de Instagram sin permiso. | Verificación de derechos; usar solo `Logo.png` hasta contar con activos autorizados. | Abierto |
| TM-003 | Se recopilan datos de contacto sin propósito, aviso, conservación o acceso definidos. | El prototipo no envía ni almacena; definir controles antes de integrar el correo de producción. | Abierto |
| TM-004 | Los enlaces de contacto o la disponibilidad implican compromisos de respuesta/cumplimiento no aprobados. | Confirmar horarios de respuesta y cobertura de cumplimiento. | Abierto |
| TM-005 | Abuso del formulario, duplicados o automatización generan consultas no deseadas. | Consentimiento obligatorio, honeypot y guardia contra duplicados/ritmo; CAPTCHA solo si el abuso lo exige. | Confirmado para MVP; producción pendiente |

La tecnología, los límites de confianza, el método de amenazas, la tolerancia al riesgo, la integración de correo, la conservación, el responsable de incidentes y la aprobación del riesgo residual siguen como TBD.
