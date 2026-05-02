export default {
  config: {
    locales: ['zh-Hans', 'en'],
    translations: {
      'zh-Hans': {
        "global.home": "首页",
        "global.content-manager": "内容管理",
        "global.plugins.content-manager": "内容管理",
        "global.plugins.content-type-builder": "内容类型构建器",
        "global.plugins.upload": "媒体库",
        "global.plugins.users-permissions": "角色权限",
        "global.plugins.i18n": "国际化",
        "global.plugins.documentation": "文档",
        "global.plugins.graphql": "GraphQL",
        "global.plugins['content-releases']": "发布管理",
        "global.plugins['strapi-cloud']": "云服务",
        "global.plugins.strapi-cloud": "Strapi 云服务",
        "global.plugins.strapi-cloud.description": "部署到 Strapi 云的说明",
        "global.marketplace": "市场",
        "global.settings": "设置",
        "app.components.LeftMenuLinkContainer.settings": "设置",
        "user": "用户",
        "users-permissions.List.button.roles": "添加新角色",
        "containers.SettingPage.editSettings.description": "拖拽字段来构建布局",
        "content-manager.containers.SettingPage.edit-settings.modal-form.mainField.hint": "设置显示的字段",
        "content-manager.containers.ListSettingsView.modal-form.size": "大小",
        "content-type-builder.contentType.draftAndPublish.label": "草稿和发布",
        "content-type-builder.contentType.draftAndPublish.description": "允许在发布前写入条目的草稿版本",
        "i18n.CheckboxConfirmation.Modal.title": "禁用本地化",
        "form.attribute.condition.no-fields": "没有可设置条件的布尔或枚举字段",
        "form.attribute.condition.apply": "应用条件",
        "window.confirm.close-modal.file": "确定吗？您的更改将丢失。",
        "title.no-override": "标题",
        "list.asset.at.finished": "资源已加载完成。文件夹已加载完成。",
        "modal.form.input.label.schedule-release": "计划发布",
        "cancel": "取消",
        "components.Select.placeholder": "选择",
        "Settings.application.header": "应用",
        "Settings.application.ai-usage": "AI 使用",
        "Settings.application.admin-seats": "管理员席位",
        "components.placeholder.select": "选择",
        "global.plugins": "插件",
        "global.more.actions": "更多操作",
        "content-manager.plugin.name": "内容管理",
        "content-type-builder.search.placeholder": "搜索",
        "content-type-builder.attribute.null.description": "用于建模数据的类型",
        "content-type-builder.attribute.text.description": "适用于描述及自传内容，但无法被精准搜索",
        "content-type-builder.attribute.email.description": "有效的电子邮件地址",
        "content-type-builder.attribute.media.description": "图片、视频或PDF等文件",
        "content-type-builder.attribute.boolean.description": "是或否、1 或 0，真或假",
        "content-type-builder.attribute.number.description": "数字",
        "content-type-builder.attribute.json.description": "JSON 格式数据",
        "content-type-builder.attribute.date.description": "日期",
        "content-type-builder.attribute.timestamp.description": "时间戳",
        "content-type-builder.table.content.create-first-content-type.import-figma": "从 Figma 导入",
        "content-manager.components.Blocks.dnd.instruction": "要重新排序块，请按 Command/Ctrl + Shift 键和上/下箭头键",
        "content-manager.components.Blocks.expand": "展开",
        "content-manager.components.Blocks.collapse": "收起",
        "content-manager.components.Blocks.add": "添加块",
        "content-manager.components.Blocks.delete": "删除块",
        "content-manager.components.Blocks.moveUp": "上移",
        "content-manager.components.Blocks.moveDown": "下移",
        "content-manager.content-types.plugin::users-permissions.user.password": "密码",
        "content-manager.content-types.plugin::users-permissions.user.blocked": "已锁定",
        "content-manager.content-types.plugin::users-permissions.user.role": "角色",
        "chat.tooltips.open-chat": "打开聊天",
        "chat.tooltips.close-chat": "关闭聊天",
        "chat.tooltips.create-chat": "新建对话",
        "chat.header.default-title": "新建对话",
        "chat.input.strapi-ai-can-make-errors": "Strapi AI 可能会犯错",
        "app.utils.drag": "拖拽",
        "plugin::users-permissions.user": "用户",
        "api::article.article": "文章",
        "article": "文章",
        "search.placeholder": "搜索",
        "content-manager.containers.list.table-headers.status": "状态",
        "content-manager.content-types.api::article.article.id": "ID",
        "content-manager.content-types.api::article.article.title": "标题",
        "content-manager.content-types.api::article.article.content": "内容",
        "content-manager.content-types.api::article.article.cover": "封面图片",
        "content-manager.content-types.api::article.article.createdAt": "创建时间",
        "content-manager.content-types.plugin::users-permissions.user.id": "ID",
        "content-manager.content-types.plugin::users-permissions.user.username": "用户名",
        "content-manager.content-types.plugin::users-permissions.user.email": "邮箱",
        "content-manager.content-types.plugin::users-permissions.user.confirmed": "已确认",
        "Home": "首页",
        "Content Manager": "内容管理",
        "Content Type Builder": "内容类型构建器",
        "Media Library": "媒体库",
        "Settings": "设置",
        "Plugins": "插件",
        "Market": "市场",
        "Releases": "发布管理",
        "Deploy": "部署",
        "User": "用户"
      }
    },
  },
  bootstrap(app) {
    const style = document.createElement('style');
    style.textContent = `
      div[class*="UpgradePlanBanner"],
      div[class*="GrowthPlanBanner"] {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    const originalConsoleError = console.error;
    console.error = (...args) => {
      if (args[0]?.includes?.('Support for defaultProps')) {
        return;
      }
      originalConsoleError.apply(console, args);
    };

    console.log('Strapi admin 本地化已启用');
  },
};
