// Contenido extraído de «Nueva web ragdoll (1).html». Mantener sincronizado con el diseño original.
import type { DetailPage } from "./types";

export const DETAILS = [
  {
    "slug": "appagon",
    "section": "caso",
    "path": "/caso/appagon",
    "docTitle": "Appagón · Ragdoll",
    "key": "appagon",
    "eyebrow": "Caso destacado · Producto propio",
    "title": "Appagón",
    "lead": "Una app móvil y web para que cualquier persona revise su factura de luz, anote sus apagones y presente un reclamo a su distribuidora en 6 pasos.",
    "heroLinks": [
      {
        "label": "Visitar appagon.com.do",
        "href": "https://appagon.com.do",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "appagon/inicio-de-appagon",
        "alt": "Inicio de Appagón: factura del mes con alerta de cobro alto y botón Revisar y reclamar"
      },
      "caption": "Inicio de Appagón"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Producto propio"
      },
      {
        "label": "Plataforma",
        "value": "Web móvil y escritorio"
      },
      {
        "label": "Nuestro rol",
        "value": "Investigación, UX/UI y producto"
      },
      {
        "label": "Desarrollo",
        "value": "Con NachOS Software & AI"
      },
      {
        "label": "Estado",
        "value": "En línea desde noviembre 2026"
      }
    ],
    "status": "publicado",
    "challenge": {
      "id": "reto-appagon",
      "eyebrow": "01 · El reto",
      "title": "Reclamar sí funciona, pero nadie te acompaña",
      "paragraphs": [
        "En el primer semestre de 2026, Protecom recibió 29,833 reclamos y falló a favor de los usuarios 17,466 veces. El 85.6 % de los reclamos eran por facturación alta.",
        "El problema no es llenar un formulario. Hay que entender la factura, juntar pruebas y aguantar semanas de espera. La calculadora de Protecom, Protecom en Línea y las apps de las distribuidoras resuelven una parte cada una, pero ninguna acompaña el camino completo."
      ]
    },
    "work": {
      "id": "hic-appagon",
      "eyebrow": "02 · Lo que hicimos",
      "title": "De la investigación al producto en línea",
      "items": [
        "Investigación de escritorio con datos de la ONE, Protecom, la Superintendencia de Electricidad y la prensa de 2026.",
        "Prueba de la lógica con tres facturas reales de Edesur y revisión del flujo con las 10 heurísticas de Nielsen.",
        "Más de 90 pantallas entre móvil y escritorio, con estados vacíos, errores y avisos diseñados uno a uno.",
        "Una librería de componentes propia para que diseño y código hablen igual.",
        "Pruebas funcionales de la versión en línea, con rondas de hallazgos y correcciones antes y después del lanzamiento."
      ]
    },
    "details": {
      "id": "dec-appagon",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "Confirmar lo que se leyó de la foto",
          "text": "Un número mal leído en una carta formal es el mayor riesgo del producto. Por eso la persona revisa y confirma cada número antes de usarlo."
        },
        {
          "title": "Diseñar también para el familiar que ayuda",
          "text": "Es probable que muchos reclamos los haga un hijo o un nieto. Puede llenar todo, y el titular solo revisa y firma."
        },
        {
          "title": "La carta sale en PDF",
          "text": "Es lo que la gente sabe abrir, imprimir y llevar a la oficina. También se puede compartir por WhatsApp, con un aviso de que compartirla no es presentarla."
        },
        {
          "title": "Guardar cada paso",
          "text": "Un trámite largo se puede cortar por un apagón o por falta de batería. La app guarda el avance para seguir después."
        },
        {
          "title": "«Se fue la luz» en un toque",
          "text": "Un botón guarda la hora exacta del apagón. La idea salió de los comentarios de la gente en Instagram."
        },
        {
          "title": "Letra grande y lectura en voz alta",
          "text": "Cada pantalla tiene «Aa» para agrandar el texto y «Escuchar» para oírla, pensando en personas mayores."
        }
      ]
    },
    "screens": {
      "id": "pant-appagon",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Diseño final · datos de prueba",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "appagon/bienvenida",
            "alt": "Bienvenida: qué hace la app y entrar con o sin cuenta"
          },
          "caption": "Bienvenida"
        },
        {
          "kind": "phone",
          "image": {
            "key": "appagon/mi-consumo",
            "alt": "Mi consumo: kWh por día de los últimos 6 meses"
          },
          "caption": "Mi consumo"
        },
        {
          "kind": "phone",
          "image": {
            "key": "appagon/paso-1-revisar-lo-leido",
            "alt": "Paso 1 · Revisar lo leído: mapa de la factura y datos por zona"
          },
          "caption": "Paso 1 · Revisar lo leído"
        },
        {
          "kind": "phone",
          "image": {
            "key": "appagon/leer-el-contador",
            "alt": "Leer el contador: guía para tomar una foto clara de los números"
          },
          "caption": "Leer el contador"
        },
        {
          "kind": "phone",
          "image": {
            "key": "appagon/paso-4-revision",
            "alt": "Paso 4 · Revisión: indicios encontrados en la factura, por nivel"
          },
          "caption": "Paso 4 · Revisión"
        },
        {
          "kind": "phone",
          "image": {
            "key": "appagon/paso-6-carta",
            "alt": "Paso 6 · Carta: el reclamo listo para la distribuidora"
          },
          "caption": "Paso 6 · Carta"
        },
        {
          "kind": "phone",
          "image": {
            "key": "appagon/apagones",
            "alt": "Apagones: botón Se fue la luz y horas sin servicio del período"
          },
          "caption": "Apagones"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "appagon/escritorio-inicio",
            "alt": "Escritorio · Inicio: la misma app en pantalla grande"
          },
          "caption": "Escritorio · Inicio"
        }
      ]
    },
    "results": {
      "id": "res-appagon",
      "eyebrow": "05 · Lo que pasó",
      "title": "La gente pidió la app antes de que existiera",
      "stats": [
        {
          "value": "197,600",
          "label": "vistas del reel «Luz de más», donde mostramos la primera idea"
        },
        {
          "value": "7.1 %",
          "label": "de quienes lo vieron lo compartió"
        },
        {
          "value": "698",
          "label": "seguidores nuevos con un solo video"
        },
        {
          "value": "30,747",
          "label": "vistas de la parte 2, hecha con los comentarios"
        }
      ],
      "paragraphs": [
        "En los comentarios, casi 100 personas preguntaron cómo se llamaba la app. De esas historias salieron funciones nuevas, como registrar un viaje y el botón «Se fue la luz»."
      ],
      "source": "Fuente: Instagram Insights de @rosaly.angelina, noviembre 2026. Datos de Protecom según Diario Libre, elCaribe y Revista Mercado."
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-appagon",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20appagon%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/greenservices",
      "name": "GreenServices+"
    }
  },
  {
    "slug": "greenservices",
    "section": "caso",
    "path": "/caso/greenservices",
    "docTitle": "GreenServices+ · Ragdoll",
    "key": "greenservices",
    "eyebrow": "Sitio web y tienda en línea · Cliente",
    "title": "GreenServices+",
    "lead": "Una sola plataforma para una empresa con tienda en línea, inmobiliaria, turismo y asesoría, con un asesor real a un mensaje de WhatsApp.",
    "heroLinks": [
      {
        "label": "Visitar greenservicesrd.com",
        "href": "https://www.greenservicesrd.com/",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "desktop",
      "image": {
        "key": "greenservices/inicio-de-greenservices-mensaje-principal",
        "alt": "Inicio de GreenServices+: mensaje principal, ofertas del día y asesor por WhatsApp"
      },
      "caption": " "
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Proyecto de cliente"
      },
      {
        "label": "Plataforma",
        "value": "Web, escritorio y móvil"
      },
      {
        "label": "Nuestro rol",
        "value": "Diseño UX/UI y desarrollo"
      },
      {
        "label": "Estado",
        "value": "En línea en greenservicesrd.com"
      }
    ],
    "status": "publicado",
    "challenge": {
      "id": "reto-greenservices",
      "eyebrow": "01 · El reto",
      "title": "Tres negocios, una sola casa",
      "paragraphs": [
        "GreenServices+ vende productos, propiedades y viajes, y además ofrece asesoría contable y de operaciones. El riesgo era un sitio que pareciera tres empresas distintas, o que escondiera la tienda.",
        "Sus clientes, además, prefieren hablar con una persona antes de comprar o invertir."
      ]
    },
    "work": {
      "id": "hic-greenservices",
      "eyebrow": "02 · Lo que hicimos",
      "title": "Una plataforma con tienda, inmobiliaria y turismo",
      "items": [
        "Inicio con dos caminos claros: «Ver ofertas de hoy» y «Habla con un asesor».",
        "Tienda en línea con buscador, filtros por categoría y precio, «solo disponibles», carrito y cuenta de cliente.",
        "Ficha de producto con precio, unidades disponibles y aviso cuando quedan pocas.",
        "Catálogo inmobiliario con filtros por ubicación, operación, tipo, precio, habitaciones y baños.",
        "Páginas de envíos, devoluciones, preguntas frecuentes, términos y privacidad."
      ]
    },
    "details": {
      "id": "dec-greenservices",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "WhatsApp con el mensaje ya escrito",
          "text": "Cada servicio abre WhatsApp con un mensaje distinto: contabilidad, proyectos, inmobiliaria, turismo o productos. El asesor sabe de qué se trata desde el primer mensaje."
        },
        {
          "title": "Confianza antes que el catálogo",
          "text": "Garantía, formas de pago, precios y asesores disponibles aparecen justo debajo del inicio, antes de pedirle a nadie que compre."
        },
        {
          "title": "El mismo patrón de filtros",
          "text": "La tienda y la inmobiliaria se filtran igual. Quien aprende a usar una sección ya sabe usar la otra."
        },
        {
          "title": "Stock a la vista",
          "text": "La ficha dice cuántas unidades quedan, para que nadie pague por algo que no hay."
        }
      ]
    },
    "screens": {
      "id": "pant-greenservices",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Sitio en línea · diciembre 2026",
      "shots": [
        {
          "kind": "desktop",
          "image": {
            "key": "greenservices/tienda",
            "alt": "Tienda: catálogo con buscador y filtros"
          },
          "caption": "Tienda"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "greenservices/ficha-de-producto",
            "alt": "Ficha de producto: precio, unidades y carrito"
          },
          "caption": "Ficha de producto"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "greenservices/inmobiliaria",
            "alt": "Inmobiliaria: propiedades con filtros"
          },
          "caption": "Inmobiliaria"
        },
        {
          "kind": "phone",
          "image": {
            "key": "greenservices/movil",
            "alt": "Móvil: inicio en el celular"
          },
          "caption": "Móvil"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-greenservices",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20greenservices%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/nachos",
      "name": "NachOS Software & AI"
    }
  },
  {
    "slug": "nachos",
    "section": "caso",
    "path": "/caso/nachos",
    "docTitle": "NachOS Software & AI · Ragdoll",
    "key": "nachos",
    "eyebrow": "Sitio web · Software e IA",
    "title": "NachOS Software & AI",
    "lead": "El sitio de una empresa de software, automatización e IA. Tenía que explicar en una línea qué hacen y llevar a la gente a agendar un diagnóstico.",
    "heroLinks": [
      {
        "label": "Visitar nachossoftware.com",
        "href": "https://www.nachossoftware.com/",
        "variant": "primary"
      },
      {
        "label": "Ver prototipo en Figma",
        "href": "https://www.figma.com/proto/DlPqhmoeTYnCSLDKl11sqf/NachOS?node-id=51-678",
        "variant": "secondary"
      }
    ],
    "heroShot": {
      "kind": "desktop",
      "image": {
        "key": "nachos/inicio-del-sitio-de-nachos",
        "alt": "Inicio del sitio de NachOS: mensaje principal y botón Agendar diagnóstico"
      },
      "caption": " "
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Sitio web"
      },
      {
        "label": "Plataforma",
        "value": "Escritorio y móvil"
      },
      {
        "label": "Nuestro rol",
        "value": "UX/UI y dirección visual"
      },
      {
        "label": "Relación",
        "value": "Socio de desarrollo de Ragdoll"
      },
      {
        "label": "Estado",
        "value": "En línea en nachossoftware.com"
      }
    ],
    "status": "publicado",
    "challenge": {
      "id": "reto-nachos",
      "eyebrow": "01 · El reto",
      "title": "Explicar algo técnico sin sonar técnico",
      "paragraphs": [
        "«Software a medida», «automatización» e «IA aplicada» suenan parecido para un dueño de negocio. El sitio tenía que decir qué ganan, no qué tecnología usan.",
        "Además, cada visita debía tener un siguiente paso claro: agendar un diagnóstico."
      ]
    },
    "work": {
      "id": "hic-nachos",
      "eyebrow": "02 · Lo que hicimos",
      "title": "Un sitio corto, con un solo objetivo",
      "items": [
        "Arquitectura de 6 secciones: inicio, quiénes somos, servicios, proyectos destacados, contacto y aliados.",
        "Mensaje principal en una línea: software, automatización e IA aplicada para empresas que quieren operar mejor.",
        "Dirección visual nocturna con ilustraciones propias, para diferenciarse de los sitios de software genéricos.",
        "Prototipo navegable en Figma para revisarlo antes de programarlo."
      ]
    },
    "details": {
      "id": "dec-nachos",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "Dos botones, no cinco",
          "text": "«Agendar diagnóstico» como acción principal y «Ver servicios» para quien aún no está listo."
        },
        {
          "title": "Servicios en cuatro tarjetas",
          "text": "Consultoría y auditoría, software a medida, diseño UX/UI e IA y automatización. Cada uno con una sola línea."
        },
        {
          "title": "Contacto sin fricción",
          "text": "Formulario de cuatro campos al lado del correo, el teléfono y la ubicación, para quien prefiere escribir directo."
        }
      ]
    },
    "screens": {
      "id": "pant-nachos",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Prototipo navegable en Figma",
      "shots": [
        {
          "kind": "desktop",
          "image": {
            "key": "nachos/quienes-somos-y-proyectos-destacados",
            "alt": "Quiénes somos y proyectos destacados"
          },
          "caption": "Quiénes somos y proyectos destacados"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "nachos/contacto-y-aliados",
            "alt": "Contacto y aliados"
          },
          "caption": "Contacto y aliados"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-nachos",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20nachos%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/carol",
      "name": "Farmacia Carol"
    }
  },
  {
    "slug": "carol",
    "section": "caso",
    "path": "/caso/carol",
    "docTitle": "Farmacia Carol · Ragdoll",
    "key": "carol",
    "eyebrow": "E-commerce · Rediseño conceptual",
    "title": "Farmacia Carol",
    "lead": "Una tienda en línea de farmacia donde lo primero es encontrar el medicamento y saber que hay alguien de confianza detrás.",
    "heroLinks": [
      {
        "label": "Ver prototipo en Figma",
        "href": "https://www.figma.com/proto/CFOcXvPJBPD6nZGItf64m6/Sin-t%C3%ADtulo?page-id=0%3A1&node-id=3-2",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "desktop",
      "image": {
        "key": "carol/inicio-de-la-tienda-buscador",
        "alt": "Inicio de la tienda: buscador, banner, señales de confianza y categorías"
      },
      "caption": " "
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Rediseño conceptual"
      },
      {
        "label": "Plataforma",
        "value": "Escritorio y móvil"
      },
      {
        "label": "Nuestro rol",
        "value": "UX/UI"
      }
    ],
    "notice": {
      "strong": "Rediseño conceptual.",
      "text": "Es una propuesta propia de Ragdoll para mostrar cómo trabajamos. Farmacia Carol no nos encargó este proyecto y no participó en él. Las marcas y los productos que aparecen pertenecen a sus dueños."
    },
    "status": "conceptual",
    "challenge": {
      "id": "reto-carol",
      "eyebrow": "01 · El reto",
      "title": "En una farmacia, nadie viene a pasear",
      "paragraphs": [
        "Quien entra a una farmacia en línea casi siempre sabe qué busca, y muchas veces lo necesita hoy. Cada clic de más es una razón para llamar o ir a otra farmacia.",
        "También necesita confiar: saber si hay farmacéutico, si aceptan su seguro y si se lo llevan a la casa."
      ]
    },
    "work": {
      "id": "hic-carol",
      "eyebrow": "02 · Lo que hicimos",
      "title": "Buscar, confiar y comprar",
      "items": [
        "El buscador en la barra superior de todas las páginas, con el texto «¿Qué estás buscando hoy?».",
        "Cuatro señales de confianza debajo del banner: domicilio nacional, farmacéutico disponible, más de 25 seguros ARS y 39 años de experiencia.",
        "Ocho categorías principales con ícono y una línea de descripción.",
        "Catálogo con filtros por categoría, precio, marca, en stock, ofertas y seguro ARS.",
        "Ficha de producto con disponibilidad, envío express en menos de 3 horas en Santo Domingo y retiro en sucursal.",
        "Consulta farmacéutica, programa de beneficios y descarga de la app en la misma página."
      ]
    },
    "details": {
      "id": "dec-carol",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "Etiquetas que responden dudas",
          "text": "«Antihistamínico · 30 tabletas» o «Alivia la tos · Jarabe» dicen para qué es y cómo viene, sin abrir la ficha."
        },
        {
          "title": "La consulta, a la vista",
          "text": "Un formulario corto para preguntarle al farmacéutico, al lado del programa de beneficios para tratamientos crónicos."
        },
        {
          "title": "Filtrar por seguro",
          "text": "Un interruptor deja ver solo lo que cubre el seguro ARS, que es la primera pregunta de mucha gente."
        },
        {
          "title": "Confianza antes que ofertas",
          "text": "Las señales de servicio van antes que los productos, porque responden lo que la gente pregunta por teléfono."
        }
      ]
    },
    "screens": {
      "id": "pant-carol",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Prototipo navegable en Figma",
      "shots": [
        {
          "kind": "desktop",
          "image": {
            "key": "carol/catalogo",
            "alt": "Catálogo: filtros por categoría, precio, marca, stock y seguro"
          },
          "caption": "Catálogo"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "carol/ficha-de-producto",
            "alt": "Ficha de producto: stock, envío express y retiro en sucursal"
          },
          "caption": "Ficha de producto"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "carol/consulta-farmaceutica-programa-de-beneficios",
            "alt": "Consulta farmacéutica, programa de beneficios y app"
          },
          "caption": "Consulta farmacéutica, programa de beneficios y app"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-carol",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20carol%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/cuesta-libros",
      "name": "Cuesta Libros"
    }
  },
  {
    "slug": "cuesta-libros",
    "section": "caso",
    "path": "/caso/cuesta-libros",
    "docTitle": "Cuesta Libros · Ragdoll",
    "key": "cuesta",
    "eyebrow": "E-commerce · Rediseño conceptual",
    "title": "Cuesta Libros",
    "lead": "Una librería en línea pensada para descubrir títulos, ver qué está leyendo la gente y comprar en pocos toques.",
    "heroLinks": [
      {
        "label": "Ver prototipo en Figma",
        "href": "https://www.figma.com/proto/CX1mg7xrleRnOujtdM3aZl/Sin-t%C3%ADtulo?page-id=0%3A1&node-id=1-3",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "desktop",
      "image": {
        "key": "cuesta-libros/inicio-redisenado-libro-destacado-mas",
        "alt": "Inicio rediseñado: libro destacado, más vendidos de la semana y novedades"
      },
      "caption": " "
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Rediseño conceptual"
      },
      {
        "label": "Plataforma",
        "value": "Escritorio"
      },
      {
        "label": "Nuestro rol",
        "value": "UX/UI"
      }
    ],
    "notice": {
      "strong": "Rediseño conceptual.",
      "text": "Es una propuesta propia de Ragdoll para mostrar cómo trabajamos. Cuesta Libros no nos encargó este proyecto y no participó en él. Las marcas y los productos que aparecen pertenecen a sus dueños."
    },
    "status": "conceptual",
    "challenge": {
      "id": "reto-cuesta",
      "eyebrow": "01 · El reto",
      "title": "Que comprar un libro se sienta como entrar a una librería",
      "paragraphs": [
        "En una librería física uno descubre libros que no buscaba: el más vendido, la novedad, la recomendación. Muchas tiendas en línea solo ofrecen un buscador y un catálogo.",
        "Queríamos que la página de inicio hiciera el trabajo del librero."
      ]
    },
    "work": {
      "id": "hic-cuesta",
      "eyebrow": "02 · Lo que hicimos",
      "title": "Una portada que recomienda",
      "items": [
        "Un libro destacado arriba, con autor, valoración, precio y dos acciones: agregar al carrito y ver detalles.",
        "«Los más vendidos de la semana», numerados del 1 al 4, como una vitrina.",
        "Novedades y próximos lanzamientos en filas separadas.",
        "Ficha del libro con sinopsis, puntos clave, público recomendado y una vista previa para leer el primer capítulo.",
        "Accesorios de lectura, como marcapáginas y bolsos, para subir el valor de la compra."
      ]
    },
    "details": {
      "id": "dec-cuesta",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "Pide el libro que no está",
          "text": "Un formulario para pedir un título que la librería no tiene, junto a la lista de los más pedidos con su número de votos. La demanda decide qué traer."
        },
        {
          "title": "Reserva y recoge",
          "text": "La ficha dice cuántos ejemplares hay en cada sucursal y en qué pasillo, y deja reservarlo para recoger en 2 horas."
        },
        {
          "title": "Ranking numerado",
          "text": "Un número grande en cada libro hace que la lista se lea de un vistazo y se recuerde."
        },
        {
          "title": "Precio siempre visible",
          "text": "Cada portada muestra el precio en pesos, sin tener que abrir la ficha."
        }
      ]
    },
    "screens": {
      "id": "pant-cuesta",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Prototipo navegable en Figma",
      "shots": [
        {
          "kind": "desktop",
          "image": {
            "key": "cuesta-libros/ficha-del-libro",
            "alt": "Ficha del libro: ejemplares por sucursal y reserva para recoger"
          },
          "caption": "Ficha del libro"
        },
        {
          "kind": "desktop",
          "image": {
            "key": "cuesta-libros/no-encuentras-lo-que-buscas",
            "alt": "¿No encuentras lo que buscas?: pedido de libros y los más solicitados"
          },
          "caption": "¿No encuentras lo que buscas?"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-cuesta",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20cuesta%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/la-sirena",
      "name": "La Sirena"
    }
  },
  {
    "slug": "la-sirena",
    "section": "caso",
    "path": "/caso/la-sirena",
    "docTitle": "La Sirena · Ragdoll",
    "key": "sirena",
    "eyebrow": "App móvil · Rediseño conceptual",
    "title": "La Sirena",
    "lead": "La app de un supermercado, con menos pasos entre buscar un producto y tenerlo en el carrito.",
    "heroLinks": [
      {
        "label": "Ver prototipo en Figma",
        "href": "https://www.figma.com/proto/pRpExX6EK1jwUatJYFs6GZ/Sirena?node-id=29-1367",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "la-sirena/inicio",
        "alt": "Inicio: dirección de entrega, buscador, oferta y categorías"
      },
      "caption": "Inicio"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Rediseño conceptual"
      },
      {
        "label": "Plataforma",
        "value": "App móvil"
      },
      {
        "label": "Nuestro rol",
        "value": "UX/UI"
      }
    ],
    "notice": {
      "strong": "Rediseño conceptual.",
      "text": "Es una propuesta propia de Ragdoll para mostrar cómo trabajamos. Grupo Ramos (La Sirena) no nos encargó este proyecto y no participó en él. Las marcas y los productos que aparecen pertenecen a sus dueños."
    },
    "status": "conceptual",
    "challenge": {
      "id": "reto-sirena",
      "eyebrow": "01 · El reto",
      "title": "La compra del súper se repite cada semana",
      "paragraphs": [
        "En el supermercado la gente compra casi lo mismo cada semana. Si la app la obliga a buscar todo desde cero, la compra en línea se vuelve más lenta que ir en persona.",
        "El rediseño busca que lo de siempre esté a un toque."
      ]
    },
    "work": {
      "id": "hic-sirena",
      "eyebrow": "02 · Lo que hicimos",
      "title": "Menos pasos hasta el carrito",
      "items": [
        "Inicio con la dirección de entrega arriba («Mi Casa»), el buscador y las categorías principales.",
        "Resultados de búsqueda con filtros por marca, precio y dieta.",
        "Botón «Añadir» en cada resultado, sin tener que abrir la ficha.",
        "Ficha de producto con los puntos que gana el cliente y el botón de añadir fijo abajo."
      ]
    },
    "details": {
      "id": "dec-sirena",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "«Última compra» en los resultados",
          "text": "Una etiqueta marca lo que la persona compró antes, para repetirlo sin dudar."
        },
        {
          "title": "Añadir desde la lista",
          "text": "Comprar diez productos no debería pedir veinte pantallas."
        },
        {
          "title": "Los puntos, a la vista",
          "text": "La ficha muestra cuántos puntos de fidelidad suma el producto antes de añadirlo."
        }
      ]
    },
    "screens": {
      "id": "pant-sirena",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Prototipo navegable en Figma",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "la-sirena/acceso",
            "alt": "Acceso: entrar a la cuenta"
          },
          "caption": "Acceso"
        },
        {
          "kind": "phone",
          "image": {
            "key": "la-sirena/busqueda",
            "alt": "Búsqueda: filtros, última compra y añadir directo"
          },
          "caption": "Búsqueda"
        },
        {
          "kind": "phone",
          "image": {
            "key": "la-sirena/ficha-de-producto",
            "alt": "Ficha de producto: puntos y añadir al carrito"
          },
          "caption": "Ficha de producto"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-sirena",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20sirena%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/arca",
      "name": "Arca Petshop"
    }
  },
  {
    "slug": "arca",
    "section": "caso",
    "path": "/caso/arca",
    "docTitle": "Arca Petshop · Ragdoll",
    "key": "arca",
    "eyebrow": "App móvil · Rediseño conceptual",
    "title": "Arca Petshop",
    "lead": "Una app para una tienda de mascotas donde lo primero que ves son tus mascotas, no el catálogo.",
    "heroLinks": [
      {
        "label": "Ver prototipo en Figma",
        "href": "https://www.figma.com/proto/htHUD98hFSwZeMLFuW1umB/Arca?node-id=9-227",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "arca/inicio",
        "alt": "Inicio: tarjetas de cada mascota y accesos a los servicios"
      },
      "caption": "Inicio"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Rediseño conceptual"
      },
      {
        "label": "Plataforma",
        "value": "App móvil"
      },
      {
        "label": "Nuestro rol",
        "value": "UX/UI"
      }
    ],
    "notice": {
      "strong": "Rediseño conceptual.",
      "text": "Es una propuesta propia de Ragdoll para mostrar cómo trabajamos. Arca Petshop no nos encargó este proyecto y no participó en él. Las marcas y los productos que aparecen pertenecen a sus dueños."
    },
    "status": "conceptual",
    "challenge": {
      "id": "reto-arca",
      "eyebrow": "01 · El reto",
      "title": "Una tienda que también cuida",
      "paragraphs": [
        "Una tienda de mascotas no solo vende alimento: también ofrece hotel, baño, estética y veterinaria. Cada servicio tiene su propio horario y su propio estado.",
        "El dueño de una mascota quiere saber, de un vistazo, qué le toca a cada una."
      ]
    },
    "work": {
      "id": "hic-arca",
      "eyebrow": "02 · Lo que hicimos",
      "title": "La mascota en el centro",
      "items": [
        "Acceso simple, con la marca de Arca.",
        "Inicio con una tarjeta por mascota que muestra su estado, como «En ruta» o «Veterinario mañana».",
        "Cuatro accesos a los servicios: hotel, baño y estética, veterinaria y tienda.",
        "Reserva de hotel con habitaciones, lo que incluye cada una y el precio por noche."
      ]
    },
    "details": {
      "id": "dec-arca",
      "eyebrow": "03 · Por qué se ve así",
      "title": "Decisiones de diseño",
      "kind": "decisions",
      "items": [
        {
          "title": "El estado de cada mascota",
          "text": "Una etiqueta en cada tarjeta responde la pregunta más común: ¿dónde está y qué le toca?"
        },
        {
          "title": "Precios antes de reservar",
          "text": "Cada habitación del hotel dice qué incluye y cuánto cuesta por noche."
        },
        {
          "title": "Recogida y entrega",
          "text": "El servicio de transporte aparece en el hotel desde el inicio, porque es lo que hace posible reservar."
        }
      ]
    },
    "screens": {
      "id": "pant-arca",
      "eyebrow": "04 · Pantallas",
      "title": "Pantallas clave",
      "badge": "Prototipo navegable en Figma",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "arca/acceso-con-la-marca-de",
            "alt": "Acceso con la marca de Arca"
          },
          "caption": "Acceso con la marca de Arca"
        },
        {
          "kind": "phone",
          "image": {
            "key": "arca/hotel",
            "alt": "Hotel: habitaciones y precio por noche"
          },
          "caption": "Hotel"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-arca",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20arca%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/lab/factura-de-luz",
      "name": "Factura de luz"
    }
  },
  {
    "slug": "factura-de-luz",
    "section": "lab",
    "path": "/lab/factura-de-luz",
    "docTitle": "Factura de luz · Ragdoll",
    "key": "lab-luz",
    "eyebrow": "Laboratorio · Prototipo",
    "title": "Factura de luz",
    "lead": "¿Tu factura cuadra con lo que marcó tu contador? Escanea, compara y reclama.",
    "heroLinks": [
      {
        "label": "Ver cómo se convirtió en Appagón",
        "href": "/caso/appagon",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "factura-de-luz/escanear",
        "alt": "Escanear: foto al contador con la lectura del día"
      },
      "caption": "Escanear"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Prototipo de laboratorio"
      },
      {
        "label": "Formato",
        "value": "Reel + prototipo navegable"
      },
      {
        "label": "Datos",
        "value": "Ficticios"
      },
      {
        "label": "Qué pasó",
        "value": "Se convirtió en Appagón"
      }
    ],
    "notice": {
      "strong": "Prototipo de laboratorio con datos ficticios.",
      "text": "Lo hicimos para probar una idea y contarla en redes. No es un producto en el mercado."
    },
    "status": "laboratorio",
    "challenge": {
      "id": "reto-lab-luz",
      "eyebrow": "01 · El reto",
      "title": "Facturas que suben sin explicación",
      "paragraphs": [
        "En 2026, la queja más repetida en RD fue la factura de luz que se duplica sin cambiar de hábitos. La gente no sabe si le están cobrando de más ni cómo probarlo.",
        "Quisimos ver si una foto al contador bastaba para empezar un reclamo."
      ]
    },
    "work": {
      "id": "hic-lab-luz",
      "eyebrow": "02 · La idea",
      "title": "Comparar lo que marcó el contador con lo que te cobraron",
      "items": [
        "Una foto al contador guarda la lectura con fecha y hora.",
        "La app compara los kWh facturados con los que marcó el contador.",
        "Los días sin luz quedan en un calendario, porque no deberían cobrarse.",
        "Con todo eso arma el reclamo, listo para enviar."
      ]
    },
    "details": {
      "id": "dec-lab-luz",
      "eyebrow": "03 · El flujo",
      "title": "Cuatro pantallas",
      "kind": "flow",
      "items": [
        {
          "title": "Escanear",
          "text": "Pones el contador dentro del marco y la app lee 14,382 kWh.",
          "number": "01"
        },
        {
          "title": "¿Cuadra?",
          "text": "Te cobraron 620 kWh y el contador marcó 310: te sobran RD$3,800 en el ejemplo.",
          "number": "02"
        },
        {
          "title": "Apagones",
          "text": "9 días y 61 horas sin luz en el mes, marcados en el calendario.",
          "number": "03"
        },
        {
          "title": "Reclamo",
          "text": "3 fotos, 2 lecturas y 9 fechas en un solo documento.",
          "number": "04"
        }
      ]
    },
    "screens": {
      "id": "pant-lab-luz",
      "eyebrow": "04 · Pantallas",
      "title": "Las cuatro pantallas",
      "badge": "Datos y tarifa ficticios",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "factura-de-luz/escanear",
            "alt": "1 · Escanear: foto al contador"
          },
          "caption": "1 · Escanear"
        },
        {
          "kind": "phone",
          "image": {
            "key": "factura-de-luz/2-cuadra",
            "alt": "2 · ¿Cuadra?: te cobraron de más"
          },
          "caption": "2 · ¿Cuadra?"
        },
        {
          "kind": "phone",
          "image": {
            "key": "factura-de-luz/3-apagones",
            "alt": "3 · Apagones: los días que no hubo luz"
          },
          "caption": "3 · Apagones"
        },
        {
          "kind": "phone",
          "image": {
            "key": "factura-de-luz/4-reclamo",
            "alt": "4 · Reclamo: todo junto, listo para enviar"
          },
          "caption": "4 · Reclamo"
        }
      ]
    },
    "results": {
      "id": "res-lab-luz",
      "eyebrow": "05 · Lo que pasó",
      "title": "De un reel a un producto real",
      "stats": [
        {
          "value": "197,600",
          "label": "vistas del reel «Luz de más»"
        },
        {
          "value": "1.5K",
          "label": "veces compartido"
        }
      ],
      "paragraphs": [
        "La respuesta fue tan grande que lo convertimos en Appagón, que hoy está en línea."
      ],
      "source": "Fuente: Instagram Insights de @rosaly.angelina, noviembre 2026."
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-lab-luz",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20lab-luz%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/lab/ya-llego",
      "name": "¿Ya Llegó?"
    }
  },
  {
    "slug": "ya-llego",
    "section": "lab",
    "path": "/lab/ya-llego",
    "docTitle": "¿Ya Llegó? · Ragdoll",
    "key": "lab-yallego",
    "eyebrow": "Laboratorio · Prototipo",
    "title": "¿Ya Llegó?",
    "lead": "Mira si tu doctor ya llegó, cuál es tu turno real según tu hora de cita y espera en tu casa.",
    "heroLinks": [
      {
        "label": "Habla con nosotros",
        "href": "https://calendar-cadence-cove.lovable.app/rosaly",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "ya-llego/mi-cita",
        "alt": "Mi cita: el doctor aún no llega y va 40 minutos tarde"
      },
      "caption": "Mi cita"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Prototipo de laboratorio"
      },
      {
        "label": "Formato",
        "value": "Reel + prototipo navegable"
      },
      {
        "label": "Datos",
        "value": "Ficticios"
      },
      {
        "label": "Sector",
        "value": "Salud"
      }
    ],
    "notice": {
      "strong": "Prototipo de laboratorio con datos ficticios.",
      "text": "Lo hicimos para probar una idea y contarla en redes. No es un producto en el mercado."
    },
    "status": "laboratorio",
    "challenge": {
      "id": "reto-lab-yallego",
      "eyebrow": "01 · El reto",
      "title": "Cita a las ocho, turno veintitrés",
      "paragraphs": [
        "En muchos consultorios la cita no garantiza la hora. Llegas temprano, te dan un turno alto y esperas horas para una consulta de pocos minutos.",
        "Quisimos devolverle a la paciente el control de su mañana."
      ]
    },
    "work": {
      "id": "hic-lab-yallego",
      "eyebrow": "02 · La idea",
      "title": "Esperar en tu casa, no en la silla",
      "items": [
        "Un semáforo dice si el doctor ya llegó y cuánto se ha atrasado.",
        "La fila se ordena por hora de cita, no por quién llegó primero.",
        "Un solo aviso, media hora antes de tu turno.",
        "Si hay una emergencia, eliges: esperar o mover la cita."
      ]
    },
    "details": {
      "id": "dec-lab-yallego",
      "eyebrow": "03 · El flujo",
      "title": "Cuatro pantallas",
      "kind": "flow",
      "items": [
        {
          "title": "Mi cita",
          "text": "«El doctor aún no llega · va 40 min tarde.» ¿Salgo ya? Todavía no.",
          "number": "01"
        },
        {
          "title": "Mi turno",
          "text": "Vas 2 de 12, ordenados por hora de cita. Espera aproximada: 25 minutos.",
          "number": "02"
        },
        {
          "title": "Aviso",
          "text": "«Te toca en 30 min. Sal ahora.» Una notificación útil y ninguna de más.",
          "number": "03"
        },
        {
          "title": "Retraso",
          "text": "Si la consulta va 1 hora tarde, decides: esperar o mover a mañana.",
          "number": "04"
        }
      ]
    },
    "screens": {
      "id": "pant-lab-yallego",
      "eyebrow": "04 · Pantallas",
      "title": "Las cuatro pantallas",
      "badge": "Datos ficticios",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "ya-llego/mi-cita",
            "alt": "1 · Mi cita: el doctor aún no llega"
          },
          "caption": "1 · Mi cita"
        },
        {
          "kind": "phone",
          "image": {
            "key": "ya-llego/2-mi-turno",
            "alt": "2 · Mi turno: vas 2 de 12"
          },
          "caption": "2 · Mi turno"
        },
        {
          "kind": "phone",
          "image": {
            "key": "ya-llego/3-aviso",
            "alt": "3 · Aviso: te toca en 30 minutos"
          },
          "caption": "3 · Aviso"
        },
        {
          "kind": "phone",
          "image": {
            "key": "ya-llego/4-retraso",
            "alt": "4 · Retraso: esperar o mover la cita"
          },
          "caption": "4 · Retraso"
        }
      ]
    },
    "results": {
      "id": "res-lab-yallego",
      "eyebrow": "05 · Lo que aprendimos",
      "title": "Un buen problema no siempre se comparte",
      "stats": [
        {
          "value": "3,257",
          "label": "vistas del reel"
        },
        {
          "value": "0.5 %",
          "label": "de quienes lo vieron lo compartió"
        }
      ],
      "paragraphs": [
        "La idea gustó, pero la app solo sirve si el consultorio la adopta, y el espectador no podía usarla por su cuenta. Desde entonces, cada prototipo debe servirle a quien lo ve sin depender de nadie más."
      ],
      "source": "Fuente: Instagram Insights de @rosaly.angelina, noviembre 2026."
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-lab-yallego",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20lab-yallego%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/lab/garantia-en-mano",
      "name": "Garantía en Mano"
    }
  },
  {
    "slug": "garantia-en-mano",
    "section": "lab",
    "path": "/lab/garantia-en-mano",
    "docTitle": "Garantía en Mano · Ragdoll",
    "key": "lab-garantia",
    "eyebrow": "Laboratorio · Prototipo",
    "title": "Garantía en Mano",
    "lead": "Guarda la factura, entiende qué cubre la garantía y sabe a quién le toca, por escrito.",
    "heroLinks": [
      {
        "label": "Habla con nosotros",
        "href": "https://calendar-cadence-cove.lovable.app/rosaly",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "garantia-en-mano/mis-cosas",
        "alt": "Mis cosas: factura de la nevera guardada y 344 días de garantía"
      },
      "caption": "Mis cosas"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Prototipo de laboratorio"
      },
      {
        "label": "Formato",
        "value": "Reel + prototipo navegable"
      },
      {
        "label": "Datos",
        "value": "Ficticios"
      },
      {
        "label": "Sector",
        "value": "Comercio"
      }
    ],
    "notice": {
      "strong": "Prototipo de laboratorio con datos ficticios.",
      "text": "Lo hicimos para probar una idea y contarla en redes. No es un producto en el mercado."
    },
    "status": "laboratorio",
    "challenge": {
      "id": "reto-lab-garantia",
      "eyebrow": "01 · El reto",
      "title": "«Mala manipulación» y el papelito perdido",
      "paragraphs": [
        "La garantía se pierde con la factura de papel. Y cuando el equipo falla, la tienda y el técnico se pasan la responsabilidad y nadie la pone por escrito.",
        "Quisimos que el cliente llegara con todo en la mano."
      ]
    },
    "work": {
      "id": "hic-lab-garantia",
      "eyebrow": "02 · La idea",
      "title": "La garantía, clarita y por escrito",
      "items": [
        "La factura queda guardada con los días de garantía que quedan.",
        "Lo que cubre y lo que no, en lenguaje simple: sí o no.",
        "Cada vuelta queda registrada, con quién habló y qué le dijeron.",
        "Si te dan una excusa, la app prepara el borrador de la queja."
      ]
    },
    "details": {
      "id": "dec-lab-garantia",
      "eyebrow": "03 · El flujo",
      "title": "Cuatro pantallas",
      "kind": "flow",
      "items": [
        {
          "title": "Factura guardada",
          "text": "Nevera comprada el 12 de octubre: te quedan 344 días de garantía.",
          "number": "01"
        },
        {
          "title": "Qué cubre",
          "text": "Enfriamiento y motor, sí. Golpes, no. Sin letra chiquita.",
          "number": "02"
        },
        {
          "title": "Te toca",
          "text": "Le toca al servicio técnico, el jueves a las 10:00 a. m., confirmado por escrito.",
          "number": "03"
        },
        {
          "title": "Queja",
          "text": "Te dijeron «mala manipulación»: la app arma la queja en PDF.",
          "number": "04"
        }
      ]
    },
    "screens": {
      "id": "pant-lab-garantia",
      "eyebrow": "04 · Pantallas",
      "title": "Las cuatro pantallas",
      "badge": "Datos ficticios",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "garantia-en-mano/mis-cosas",
            "alt": "1 · Factura guardada: días de garantía"
          },
          "caption": "1 · Factura guardada"
        },
        {
          "kind": "phone",
          "image": {
            "key": "garantia-en-mano/2-que-cubre",
            "alt": "2 · Qué cubre: sí y no, sin letra chiquita"
          },
          "caption": "2 · Qué cubre"
        },
        {
          "kind": "phone",
          "image": {
            "key": "garantia-en-mano/3-te-toca",
            "alt": "3 · Te toca: quién responde y cuándo"
          },
          "caption": "3 · Te toca"
        },
        {
          "kind": "phone",
          "image": {
            "key": "garantia-en-mano/4-queja",
            "alt": "4 · Queja: el borrador en PDF"
          },
          "caption": "4 · Queja"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-lab-garantia",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20lab-garantia%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/lab/mi-silla",
      "name": "Mi Silla"
    }
  },
  {
    "slug": "mi-silla",
    "section": "lab",
    "path": "/lab/mi-silla",
    "docTitle": "Mi Silla · Ragdoll",
    "key": "lab-misilla",
    "eyebrow": "Laboratorio · Prototipo",
    "title": "Mi Silla",
    "lead": "La agenda real del salón, el precio completo antes de ir y una hora con candado.",
    "heroLinks": [
      {
        "label": "Habla con nosotros",
        "href": "https://calendar-cadence-cove.lovable.app/rosaly",
        "variant": "primary"
      }
    ],
    "heroShot": {
      "kind": "phone",
      "image": {
        "key": "mi-silla/agenda-real-del-dia",
        "alt": "Agenda real del día: horas libres y ocupadas"
      },
      "caption": "Agenda real del día"
    },
    "facts": [
      {
        "label": "Tipo",
        "value": "Prototipo de laboratorio"
      },
      {
        "label": "Formato",
        "value": "Reel + prototipo navegable"
      },
      {
        "label": "Datos",
        "value": "Ficticios"
      },
      {
        "label": "Sector",
        "value": "Belleza"
      }
    ],
    "notice": {
      "strong": "Prototipo de laboratorio con datos ficticios.",
      "text": "Lo hicimos para probar una idea y contarla en redes. No es un producto en el mercado."
    },
    "status": "laboratorio",
    "challenge": {
      "id": "reto-lab-misilla",
      "eyebrow": "01 · El reto",
      "title": "Cita a las 10, sales a las 3",
      "paragraphs": [
        "En muchos salones la cita es una idea general. Te dan una hora, pero llegan otras personas, el precio cambia por «mucho pelo» y el sábado se va entero.",
        "Quisimos que la clienta supiera la verdad antes de salir de la casa."
      ]
    },
    "work": {
      "id": "hic-lab-misilla",
      "eyebrow": "02 · La idea",
      "title": "Tu hora es tu hora",
      "items": [
        "La agenda del día muestra qué horas están libres y cuáles ocupadas.",
        "El precio sale completo y desglosado, con el extra por pelo largo incluido.",
        "La reserva queda con candado: nadie más ocupa esa silla.",
        "Al llegar, la app calcula a qué hora sales."
      ]
    },
    "details": {
      "id": "dec-lab-misilla",
      "eyebrow": "03 · El flujo",
      "title": "Cuatro pantallas",
      "kind": "flow",
      "items": [
        {
          "title": "Agenda real",
          "text": "El sábado 14, con las horas libres y ocupadas a la vista.",
          "number": "01"
        },
        {
          "title": "Precio antes de ir",
          "text": "Lavado, secado, tratamiento y extra por pelo largo: RD$2,500, sin sorpresas.",
          "number": "02"
        },
        {
          "title": "Hora con candado",
          "text": "Sábado 10:00, silla N.º 3. Nadie se mete.",
          "number": "03"
        },
        {
          "title": "Llegaste",
          "text": "Sales aproximadamente a las 11:30 a. m.",
          "number": "04"
        }
      ]
    },
    "screens": {
      "id": "pant-lab-misilla",
      "eyebrow": "04 · Pantallas",
      "title": "Las cuatro pantallas",
      "badge": "Datos ficticios",
      "shots": [
        {
          "kind": "phone",
          "image": {
            "key": "mi-silla/agenda-real-del-dia",
            "alt": "1 · Agenda real: horas libres y ocupadas"
          },
          "caption": "1 · Agenda real"
        },
        {
          "kind": "phone",
          "image": {
            "key": "mi-silla/2-precio-antes-de-ir",
            "alt": "2 · Precio antes de ir: total desglosado"
          },
          "caption": "2 · Precio antes de ir"
        },
        {
          "kind": "phone",
          "image": {
            "key": "mi-silla/3-tu-reserva",
            "alt": "3 · Tu reserva: hora con candado"
          },
          "caption": "3 · Tu reserva"
        },
        {
          "kind": "phone",
          "image": {
            "key": "mi-silla/4-llegaste",
            "alt": "4 · Llegaste: a qué hora sales"
          },
          "caption": "4 · Llegaste"
        }
      ]
    },
    "contact": {
      "calendar": "https://calendar-cadence-cove.lovable.app/rosaly?utm_source=web&utm_campaign=caso-lab-misilla",
      "whatsapp": "https://wa.me/18494952308?text=Hola%20Ragdoll%2C%20vi%20el%20caso%20lab-misilla%20y%20quiero%20hablar%20de%20mi%20proyecto"
    },
    "next": {
      "path": "/caso/appagon",
      "name": "Appagón"
    }
  }
] satisfies DetailPage[];
