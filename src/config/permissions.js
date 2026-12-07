export const PERMISSIONS = {
  admin: [
    'dashboard.ver',
    'dispositivos.ver', 'dispositivos.editar',
    'monitoreo.ver',
    'incidencias.ver_todas', 'incidencias.detalle', 'incidencias.gestionar',
    'mantenimiento.ver', 'mantenimiento.editar',
    'estadisticas.ver',
    'usuarios.gestionar',
    'ubicaciones.gestionar',
    'agentes.gestionar',
    'configuracion.gestionar',
  ],

  tecnico: [
    'dashboard.ver',
    'dispositivos.ver',                       // solo consulta
    'monitoreo.ver',
    'incidencias.cola', 'incidencias.asignadas',
    'incidencias.detalle', 'incidencias.gestionar',
    'mantenimiento.ver', 'mantenimiento.editar',
    'estadisticas.ver',
  ],

  responsable: [
    'dashboard.ver',
    'dispositivos.ver', //equipos de su área
    'incidencias.ver_area', 'incidencias.detalle', 'incidencias.crear',
    'mantenimiento.ver',
    'estadisticas.ver',
  ],

  solicitante: [
    'inicio.ver',
    'incidencias.crear', 'incidencias.propias', 'incidencias.detalle',
  ],
}

//que datos puede ver cada rol dentro de una misma página
export const SCOPE_BY_ROLE = {
  admin: 'global',        //todo
  tecnico: 'global',      //todo
  responsable: 'area',    //solo su area
  solicitante: 'propio',  //solo lo que él creo
}