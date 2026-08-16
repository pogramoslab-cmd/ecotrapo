# Documento de requisitos del producto

| Campo | Valor |
|---|---|
| Estado | Prototipo de validación; producción pendiente |
| Responsable | TBD |
| Aprobador | TBD |
| Trazabilidad | `N-001`, `N-002`, `O-001`, `O-002`, `D-003`, `D-004`, `D-005`, `D-006`, `D-008`-`D-014` |

## Definición del producto

El producto actual es un prototipo web sin comercio electrónico que presenta paños estándar de 40 × 50 cm, con composición variable de jeans, polerones, poleras y telas gruesas recuperados, a personas de Mantenimiento de maquinaria industrial y minera y plantas industriales. Se ofrecen paquetes de 50 y cantidades personalizadas. Compras colabora con la persona que necesita el trabajo. El mercado inicial es Tarapacá.

## Requisitos de contacto

- Teléfono/WhatsApp: `+56 9 3190 9921`
- Correo: `marcelo.prado@ecotrapo.cl`
- Instagram: `@ecotrapotarapaca`
- Responsable y horario: Marcelo Prado; lunes a viernes de 08:00 a 18:00 y sábados de 08:00 a 13:00.
- Entrega: retiro y despacho a todo Chile; costo, plazo, operador y condiciones se acuerdan directamente con cada comprador.
- Dominio objetivo: `ecotrapo.cl`.

## Requisitos

| ID | Requisito | Prioridad | Evidencia | Estado |
|---|---|---|---|---|
| PRD-001 | Explicar la oferta y su público previsto de mantenimiento industrial. | Obligatorio | Revisión de contenido | Borrador |
| PRD-002 | Representar paños de 40 × 50 cm, en paquete de 50 o cantidad personalizada. | Obligatorio | Revisión de producto | Confirmado |
| PRD-003 | Limitar la redacción ambiental a textiles recuperados mientras no exista evidencia adicional y usar la frase aprobada de experiencia reportada sin convertirla en garantía técnica. | Obligatorio | Revisión de afirmaciones | Confirmado provisionalmente |
| PRD-004 | Proporcionar vías de contacto directo usando los canales verificados. | Obligatorio | Revisión de UX y enlaces | Borrador |
| PRD-005 | No implementar pagos, pedidos en línea ni afirmaciones no aprobadas. | Obligatorio | Revisión de aceptación | Borrador |
| PRD-006 | El alcance inmediato es una página web en validación; la aprobación formal y la publicación en `ecotrapo.cl` forman parte del proyecto, mientras hosting queda fuera de alcance. | Obligatorio | Revisión de alcance | Confirmado |
| PRD-007 | Reflejar el flujo entre Compras y la persona de Mantenimiento que necesita el trabajo. | Obligatorio | Revisión de contenido/UX | Confirmado |
| PRD-008 | El formulario MVP contiene exactamente nombre, teléfono, correo y mensaje, con consentimiento obligatorio; no requiere cuenta, inicio de sesión ni identificación automática. | Obligatorio | Prueba de formulario | Confirmado para MVP |
| PRD-009 | La página documenta un formulario cuyo destino previsto es `marcelo.prado@ecotrapo.cl`, sin base de datos/CRM propio, con consentimiento obligatorio y enlace al aviso de privacidad; la integración productiva queda fuera de esta etapa. | Obligatorio | Revisión de arquitectura/privacidad | Confirmado para esta etapa |

Los precios internos están definidos: paquete de 50 a CLP 49.990 netos, precio preferencial; personalizado a CLP 1.200 netos por paño, con descuentos de 8% (1–20), 15% (21–50) y 18% (51+), más IVA. La web no publica precios y llama a consultar tras el contacto. Hay stock habitual y se preparan solicitudes especiales de cantidades o empaquetado. No existen evidencias para afirmar durabilidad, pelusa o reutilización adicional. La integración productiva y los datos legales/aviso de privacidad quedan fuera de esta etapa; la aprobación formal y publicación sí pertenecen al proyecto. Hosting, analítica, monitoreo, respaldos, continuidad operativa y pagos/checkout online están fuera de alcance.
