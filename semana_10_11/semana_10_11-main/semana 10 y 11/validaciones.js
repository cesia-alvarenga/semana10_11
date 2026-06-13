// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.


db.createCollection("materias", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["codigo", "nombre", "area", "uv"],
      properties: {
        codigo: {
          bsonType: "string",
          description: "El código es obligatorio"
        },
        nombre: {
          bsonType: "string",
          minLength: 5,
          description: "El nombre debe tener mínimo 5 caracteres"
        },
        area: {
          enum: ["Base de Datos", "Programación", "Redes"],
          description: "Área debe ser una de las permitidas"
        },
        uv: {
          bsonType: "int",
          minimum: 1,
          maximum: 6,
          description: "UV debe estar entre 1 y 6"
        }
      }
    }
  }
});


db.createCollection("evaluaciones", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre_evaluacion", "porcentaje", "tipo", "fecha"],
      properties: {
        nombre_evaluacion: {
          bsonType: "string",
          description: "Nombre de la evaluación obligatorio"
        },
        porcentaje: {
          bsonType: "int",
          minimum: 1,
          maximum: 100,
          description: "Porcentaje debe estar entre 1 y 100"
        },
        tipo: {
          enum: ["Parcial", "Final", "Proyecto"],
          description: "Tipo debe ser uno de los valores permitidos"
        },
        fecha: {
          bsonType: "date",
          description: "Fecha debe ser tipo date"
        }
      }
    }
  }
});

db.createCollection("inscripciones", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["carnet_estudiante", "codigo_grupo", "ciclo", "estado", "fecha_inscripcion"],
      properties: {
        carnet_estudiante: {
          bsonType: "string",
          description: "Carnet obligatorio"
        },
        codigo_grupo: {
          bsonType: "string",
          description: "Código de grupo obligatorio"
        },
        ciclo: {
          bsonType: "int",
          minimum: 1,
          description: "Ciclo debe ser un número válido"
        },
        estado: {
          enum: ["Inscrito", "Retirado", "Aprobado"],
          description: "Estado debe ser uno de los permitidos"
        },
        fecha_inscripcion: {
          bsonType: "date",
          description: "Fecha de inscripción obligatoria"
        }
      }
    }
  }
});
