# Flujos de usuario

| ID | Actor | Objetivo | Pasos | Evidencia de éxito | Estado |
|---|---|---|---|---|---|
| UF-001 | Persona de Mantenimiento con apoyo de Compras | Entender la oferta y contactar a ecotrapo | Ingresar al sitio -> revisar la necesidad de mantenimiento y el contexto de valor -> elegir un canal o completar nombre, teléfono, correo, mensaje y consentimiento | El canal y el propósito del contacto son claros | Confirmado para el prototipo |
| UF-002 | Revisor | Comparar direcciones visuales | Abrir `mockups/index.html` -> revisar seis direcciones -> usar `Sistemas de mantenimiento`, dirección 06, como base | La dirección seleccionada queda registrada como base, no como aprobación de producción | Confirmado |

El prototipo no envía ni almacena el formulario. El consentimiento no es verificación humana; honeypot y guardia contra duplicados/ritmo son controles iniciales. CAPTCHA, estados de error del servidor y flujo de producción siguen como TBD.
