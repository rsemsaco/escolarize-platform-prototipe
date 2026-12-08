---
title: Escolarize
slug: /
sections:
  - type: GenericSection
    title:
      text: Banco de Dados de Psicologia Escolar e Educacional
      color: text-dark
      type: TitleBlock
    subtitle: Brasil & América Latina
    text: >+
      <div style="text-align: left">O Primeiro Banco de Dados de Acesso Aberto
      da América Latina que engloba produções científicas voltadas para a área
      da Psicologia Escolar e Educacional.</div>

    actions:
      - label: Realizar Consulta
        altText: ''
        url: /#bancodedados
        showIcon: false
        icon: arrowRight
        iconPosition: right
        style: primary
        elementId: ''
        type: Button
      - label: Saiba Mais
        altText: ''
        url: /#idealizadoresdoprojeto
        showIcon: true
        icon: arrowRight
        iconPosition: right
        style: primary
        elementId: ''
        type: Link
    media:
      url: /images/escolarize-hero.webp
      width: 1280
      height: 730
      fetchPriority: high
      altText: Ilustração com livros, materiais escolares e visualizações de dados
      elementId: ''
      type: ImageBlock
    badge:
      label: Escolarize
      color: text-primary
      type: Badge
    elementId: inicio-escolarize
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        flexDirection: row
        padding:
          - pt-16
          - pl-16
          - pb-16
          - pr-16
      text:
        textAlign: justify
  - title:
      text: Idealizadores do Projeto
      color: text-primary
      styles:
        self:
          textAlign: center
      type: TitleBlock
    subtitle: >-
      A Plataforma Escolarize nasceu de um projeto de pesquisa do Instituto de
      Psicologia da Universidade de São Paulo (IP-USP)
    items:
      - title: Ricardo Maggessi
        tagline: Apresentamos
        subtitle: Idealizador e Engenheiro da Plataforma
        text: >
          Graduando em Psicologia na Universidade de São Paulo, Bolsista do
          Programa Unificado de Bolsas
        image:
          url: /images/escolarize-ricardo.webp
          width: 576
          height: 720
          loading: lazy
          decoding: async
          altText: Placeholder Image
          styles:
            self:
              borderRadius: x-large
          type: ImageBlock
        colors: bg-light-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: x-large
            flexDirection: col
        type: FeaturedItem
      - title: Marilene Proença
        tagline: Apresentamos
        subtitle: Orientadora do Projeto de Pesquisa
        text: >
          Professora Doutora em Psicologia Escolar e Educacional pela
          Universidade de São Paulo
        image:
          url: /images/escolarize-marilene.webp
          width: 651
          height: 720
          loading: lazy
          decoding: async
          altText: Placeholder image
          styles:
            self:
              borderRadius: x-large
          type: ImageBlock
        colors: bg-light-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: x-large
            flexDirection: col
        type: FeaturedItem
      - title: Janaina Cassiano
        tagline: Apresentamos
        subtitle: Co-Orientadora do Projeto
        text: >


          Professora Doutora em Psicologia Escolar e Educacional pela
          Universidade de Catalão
        image:
          url: /images/escolarize-janaina.webp
          width: 576
          height: 720
          loading: lazy
          decoding: async
          altText: Placeholder image
          styles:
            self:
              borderRadius: x-large
          type: ImageBlock
        colors: bg-light-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: x-large
            flexDirection: col
        type: FeaturedItem
    variant: three-col-grid
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pt-16
          - pl-8
          - pb-16
          - pr-8
        justifyContent: center
      subtitle:
        textAlign: center
        fontWeight: 400
    type: FeaturedItemsSection
    elementId: idealizadoresdoprojeto
  - subtitle: Instituições Contribuintes
    elementId: instituicoes
    images:
      - url: /images/OIP.jpg
        altText: Universidade de São Paulo (USP)
        type: ImageBlock
      - url: /images/logo cnpq.png
        altText: CNPq
        type: ImageBlock
      - url: /images/CAPES_logo_resized.png
        altText: CAPES
        type: ImageBlock
    motion: static
    colors: bg-light-fg-dark
    styles:
      self:
        justifyContent: center
      subtitle:
        textAlign: center
        fontWeight: 500
    type: ImageGallerySection
  - type: FeaturedItemsSection
    title:
      text: Indicadores da Plataforma
      color: text-dark
      styles:
        self:
          textAlign: center
      type: TitleBlock
    subtitle: Selecione o banco com o qual deseja interagir
    items:
      - type: FeaturedItem
        title: Brasil
        subtitle: Banco de Dados
        text: >+
          Com mais de **20k publicações científicas**,
          este banco conta com diversas publicações
          predominantemente do **território brasileiro**.

        actions:
          - type: Button
            label: Consultar
            altText: ''
            url: /banco_brasileiro
            showIcon: true
            icon: arrowRight
            iconPosition: right
            style: secondary
            elementId: ''
        elementId: entrada-brasil
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: x-large
            flexDirection: row
            justifyContent: center
            textAlign: left
        image:
          type: ImageBlock
          altText: ''
          elementId: ''
          url: /images/icon1.svg
          styles:
            self:
              borderRadius: x-large
      - title: América Latina
        subtitle: Banco de Dados
        text: >+
          Com mais de **30k publicações científicas**, este banco conta com
          diversas publicações predominantemente **latinoamericanas**.

        image:
          url: /images/icon2.svg
          altText: ''
          elementId: ''
          type: ImageBlock
        actions:
          - type: Button
            label: Consultar
            altText: ''
            url: /banco_latinoamericano
            showIcon: true
            icon: arrowRight
            iconPosition: right
            style: secondary
            elementId: ''
        elementId: entrada-latinoamerica
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: x-large
            flexDirection: row
            textAlign: left
            justifyContent: center
        type: FeaturedItem
      - title: Geral
        subtitle: Banco de Dados
        text: >+
          Com mais de **50k publicações científicas**, este banco representa
          a **junção das publicações** Brasileiras e Latinoamericanas.

        image:
          url: /images/icon3.svg
          altText: ''
          elementId: ''
          type: ImageBlock
        actions:
          - type: Button
            label: Consultar
            altText: ''
            url: /banco_geral
            showIcon: true
            icon: arrowRight
            iconPosition: right
            style: secondary
            elementId: ''
        elementId: entrada-geral
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-8
              - pl-8
              - pb-8
              - pr-8
            borderRadius: x-large
            flexDirection: row
        type: FeaturedItem
    actions: []
    badge:
      label: Escolarize
      color: text-primary
      styles:
        self:
          textAlign: center
      type: Badge
    elementId: bancodedados
    variant: three-col-grid
    colors: bg-neutral-fg-dark
    styles:
      self:
        padding:
          - pb-16
          - pt-16
          - pl-16
          - pr-16
        justifyContent: center
      subtitle:
        textAlign: center
  - title: Divider
    colors: bg-light-fg-dark
    styles:
      self:
        padding:
          - pt-7
          - pl-7
          - pb-7
          - pr-7
    type: DividerSection
  - title:
      text: Inovação & Educação
      color: text-dark
      styles:
        self:
          textAlign: center
      type: TitleBlock
    subtitle: Explorando Fronteiras
    elementId: sobre-o-projeto
    text: >+
      <div style="text-align: center">O projeto, desenvolvido ao longo
      de dois anos por alunos bolsistas e vinculado ao Laboratório
      Interinstitucional de Estudos e Pesquisas em Psicologia Escolar (LIEPPE),
      dedicou-se a mapear publicações científicas produzidas entre 2010 e 2023
      na área da Psicologia Escolar e Educacional. A iniciativa resultou em
      indicadores longitudinais inéditos e na construção de um acervo que
      oferece uma visão abrangente da produção científica brasileira e
      latino-americana, fortalecendo o campo, incentivando novas pesquisas e
      subsidiando a formulação de políticas públicas mais eficazes.</div>

    badge:
      label: Escolarize
      color: text-primary
      styles:
        self:
          textAlign: center
      type: Badge
    colors: bg-light-fg-dark
    styles:
      self:
        flexDirection: col
        justifyContent: center
      subtitle:
        textAlign: center
    type: GenericSection
    media:
      type: ImageBlock
      url: /images/escolarize-projeto.webp
      width: 1200
      height: 805
      loading: lazy
      decoding: async
      altText: Estantes com livros em uma biblioteca
      elementId: ''
      styles:
        self:
          borderRadius: medium
  - title:
      text: Uma Ciência Que Rompe Fronteiras
      color: text-dark
      type: TitleBlock
    subtitle: Vertente Histórico-Cultural
    elementId: vertente-historico-cultural
    text: >
      Contando com mais de **50.000 produções científicas**, o projeto foi
      pioneiro na criação de um acervo de dados direcionado exclusivamente à
      área de Psicologia Escolar e Educacional.
    actions:
      - label: Realizar Consulta
        url: /#bancodedados
        icon: arrowRight
        iconPosition: right
        style: secondary
        type: Button
      - label: Saiba Mais
        url: /
        showIcon: true
        icon: arrowRight
        iconPosition: right
        style: primary
        type: Link
    media:
      url: /images/7af2e758-9a7c-4991-ba76-5e8464f3f912.jpeg
      altText: Fun feature preview
      type: ImageBlock
    badge:
      label: Pioneirismo
      color: text-primary
      type: Badge
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
      text:
        textAlign: justify
    type: GenericSection
  - title:
      text: Tecnologia Eficaz E Inteligente
      color: text-dark
      type: TitleBlock
    subtitle: Computação Consciente
    elementId: metodologia
    text: >
      Mais de **300 buscas avançadas** em plataformas abertas foram realizadas
      por meio de automações em fluxos de pesquisa.
    actions:
      - label: Realizar Consulta
        url: /#bancodedados
        icon: arrowRight
        iconPosition: right
        style: secondary
        type: Button
      - label: Saiba Mais
        url: /
        showIcon: true
        icon: arrowRight
        iconPosition: right
        style: primary
        type: Link
    media:
      url: /images/88bfe6d7-6745-4270-8c0b-4239bf61691d.jpeg
      altText: Dope design preview
      type: ImageBlock
    badge:
      label: Inovação
      color: text-primary
      type: Badge
    colors: bg-light-fg-dark
    styles:
      self:
        alignItems: center
        flexDirection: row-reverse
      text:
        textAlign: justify
    type: GenericSection
  - title: Divider
    colors: bg-light-fg-dark
    styles:
      self:
        padding:
          - pt-7
          - pl-7
          - pb-7
          - pr-7
    type: DividerSection
  - type: CarouselSection
    title: null
    subtitle: Relatos sobre o potencial da Plataforma
    items:
      - title: >-
          “Uma plataforma como a Escolarize pode reduzir significativamente o
          tempo necessário para localizar produções específicas da Psicologia
          Escolar e Educacional.”
        tagline: Relato modelo
        subtitle: 'Perfil ilustrativo — Pesquisador(a) em Psicologia Escolar e Educacional'
        text: >-
          Conteúdo demonstrativo enquanto os relatos reais estão em processo de
          coleta e autorização. O exemplo destaca o potencial da busca integrada
          para apoiar levantamentos bibliográficos e novas pesquisas.
        image:
          url: /images/person-placeholder-light.png
          altText: Avatar neutro de relato modelo
          styles:
            self:
              borderRadius: full
          type: ImageBlock
        actions: []
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-9
              - pb-9
              - pl-9
              - pr-9
            textAlign: left
            borderRadius: large
            flexDirection: row
            justifyContent: center
        type: FeaturedItem
      - title: >-
          “Reunir produções brasileiras e latino-americanas em um mesmo ambiente
          pode ampliar a visibilidade de perspectivas que nem sempre aparecem
          juntas nas buscas tradicionais.”
        tagline: Relato modelo
        subtitle: 'Perfil ilustrativo — Psicólogo(a) Escolar'
        text: >-
          Conteúdo demonstrativo. O relato representa uma possível percepção de
          profissionais interessados em aproximar a produção científica da
          prática em Psicologia Escolar e Educacional.
        image:
          url: /images/person-placeholder-light.png
          altText: Avatar neutro de relato modelo
          styles:
            self:
              borderRadius: full
          type: ImageBlock
        actions: []
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-9
              - pb-9
              - pl-9
              - pr-9
            textAlign: left
            borderRadius: large
            flexDirection: row
            justifyContent: center
        type: FeaturedItem
      - title: >-
          “Filtros por período, periódico e marcadores temáticos tornam a
          exploração de um acervo extenso mais objetiva e podem facilitar a
          construção de revisões e recortes de pesquisa.”
        tagline: Relato modelo
        subtitle: 'Perfil ilustrativo — Estudante e Pesquisador(a)'
        text: >-
          Conteúdo demonstrativo. Este exemplo enfatiza a utilidade dos recursos
          de busca, filtragem e exportação para estudantes em diferentes etapas
          de formação e investigação científica.
        image:
          url: /images/person-placeholder-light.png
          altText: Avatar neutro de relato modelo
          styles:
            self:
              borderRadius: full
          type: ImageBlock
        actions: []
        colors: bg-neutralAlt-fg-dark
        styles:
          self:
            padding:
              - pt-9
              - pb-9
              - pl-9
              - pr-9
            textAlign: left
            borderRadius: large
            flexDirection: row
            justifyContent: center
        type: FeaturedItem
    elementId: relatos-modelo
    variant: next-prev-nav
    colors: bg-light-fg-dark
    styles:
      self:
        justifyContent: center
      subtitle:
        textAlign: center
  - title:
      text: Participar de futuros Grupos de Pesquisa
      color: text-dark
      type: TitleBlock
    subtitle: Queremos te Conhecer
    elementId: contato
    text: >
      Convidamos pesquisadores, estudantes e interessados a entrarem em contato
      para participação em futuros projetos e iniciativas do LIEPPE. Sua
      colaboração científica é fundamental para fortalecer o campo da Psicologia
      Escolar e Educacional. Junte-se a nós na construção coletiva de
      conhecimento e na promoção de práticas e políticas mais eficazes.
    media:
      fields:
        - name: name
          label: Nome
          hideLabel: false
          placeholder: Seu nome
          isRequired: true
          width: full
          type: TextFormControl
        - name: email
          label: E-mail
          hideLabel: false
          placeholder: Seu e-mail
          isRequired: true
          width: full
          type: EmailFormControl
        - name: message
          label: Mensagem
          hideLabel: false
          placeholder: Sua mensagem
          width: full
          type: TextareaFormControl
      elementId: contact-form
      styles:
        self:
          padding:
            - pt-6
            - pb-6
            - pl-6
            - pr-6
          borderColor: border-dark
          borderStyle: solid
          borderWidth: 1
          borderRadius: large
      type: FormBlock
      submitButton:
        type: SubmitButtonFormControl
        label: Enviar
        showIcon: false
        icon: arrowRight
        iconPosition: right
        style: primary
        elementId: null
    badge:
      label: Contato
      color: text-primary
      type: Badge
    colors: bg-light-fg-dark
    type: GenericSection
    styles:
      text:
        textAlign: justify
seo:
  metaTitle: Escolarize | Psicologia Escolar e Educacional
  metaDescription: This demo site is built with Netlify Create.
  socialImage: /images/main-hero.jpg
  type: Seo
type: PageLayout
---
