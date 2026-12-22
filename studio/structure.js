// Orden del menú lateral del panel
export const structure = (S) =>
  S.list()
    .title('Contenido')
    .items([
      S.listItem()
        .title('Ajustes de la web')
        .id('ajustes')
        .child(S.document().schemaType('ajustes').documentId('ajustes').title('Ajustes de la web')),
      S.divider(),
      S.documentTypeListItem('proyecto').title('Trabajos'),
      S.documentTypeListItem('cliente').title('Clientes'),
      S.documentTypeListItem('testimonio').title('Testimonios'),
      S.documentTypeListItem('pregunta').title('Preguntas frecuentes'),
      S.divider(),
      S.documentTypeListItem('post').title('Blog'),
    ]);
