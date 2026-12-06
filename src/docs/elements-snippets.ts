/* Pure: also used by scripts/build-registry.ts to append @pawkit/elements usage in agent docs. */

export const ELEMENTS_SNIPPETS: Record<string, string> = {
	button: `<button class="pk-button" data-variant="primary">{tx("发布", "Publish")}</button>
<button class="pk-button">{tx("草稿", "Draft")}</button>
<button class="pk-button" data-variant="surface">{tx("新建", "New")}</button>
<button class="pk-button" data-variant="ghost">{tx("取消", "Cancel")}</button>
<button class="pk-button" data-variant="danger">{tx("删除", "Delete")}</button>
<button class="pk-button" data-variant="primary" aria-busy="true">{tx("发布", "Publish")}</button>`,

	switch: `<input type="checkbox" role="switch" class="pk-switch" checked aria-label="Wi-Fi" />
<input type="checkbox" role="switch" class="pk-switch" aria-label="Bluetooth" />
<input type="checkbox" role="switch" class="pk-switch" disabled aria-label="Disabled" />`,

	checkbox: `<label style="display:flex;align-items:center;gap:10px">
  <input type="checkbox" class="pk-checkbox" checked />
  {tx("整理灰阶与圆角 token", "Refine gray and radius tokens")}
</label>`,

	"segmented-control": `<pk-segmented aria-label={tx("时间范围", "Range")}>
  <button data-active>{tx("日", "Day")}</button>
  <button>{tx("周", "Week")}</button>
  <button>{tx("月", "Month")}</button>
  <button>{tx("年", "Year")}</button>
</pk-segmented>`,

	input: `<label class="pk-label">
  {tx("你的名字", "Your name")}
  <input class="pk-input" placeholder="Dogxi" />
</label>
<textarea class="pk-input" placeholder={tx("写点备注…", "Leave a note…")}></textarea>`,

	kbd: `<p>{tx("按", "Press")} <kbd class="pk-kbd">⌘</kbd> <kbd class="pk-kbd">K</kbd> {tx("打开搜索", "to search")}</p>`,

	card: `<div class="pk-card">
  <h3 class="pk-card-title">Low Tide</h3>
  <p class="pk-card-description">Mario · 3:48</p>
</div>`,

	list: `<h4 class="pk-list-title">{tx("账户", "Account")}</h4>
<div class="pk-list">
  <a class="pk-list-item" href="#mail">{tx("邮箱", "Mail")}</a>
  <label class="pk-list-item" style="justify-content:space-between">
    {tx("深色模式", "Dark mode")}
    <input type="checkbox" role="switch" class="pk-switch" checked />
  </label>
</div>`,

	tabs: `<pk-segmented role="tablist" data-variant="line">
  <button aria-controls="panel-overview" data-active>{tx("概览", "Overview")}</button>
  <button aria-controls="panel-activity">{tx("动态", "Activity")}</button>
</pk-segmented>
<div id="panel-overview">{tx("本周新增 3 个组件。", "3 new components this week.")}</div>
<div id="panel-activity" hidden>{tx("小狗睡了 42 次。", "The pup napped 42 times.")}</div>`,

	avatar: `<img class="pk-avatar" src="https://github.com/dogxii.png" alt="Dogxi" />
<img class="pk-avatar" data-size="lg" src="https://github.com/dogxii.png" alt="Dogxi" />`,

	tooltip: `<button class="pk-button" data-size="icon" aria-label={tx("粗体", "Bold")} data-tooltip={tx("粗体", "Bold")}>
  B
</button>`,

	toast: `<script type="module">
  import { toast } from "@pawkit/elements";

  toast(tx("已复制链接", "Link copied"));
  toast.success(tx("已保存", "Saved"), { description: tx("更改已同步至云端", "Changes synced to the cloud") });
  toast.error(tx("网络断开了", "You’re offline"));
  toast(tx("已移到废纸篓", "Moved to Trash"), { action: { label: tx("撤销", "Undo"), onClick: () => {} } });
</script>`,

	popover: `<button class="pk-button" data-variant="surface" popovertarget="rename-pop">
  {tx("重命名", "Rename")}
</button>
<div id="rename-pop" popover class="pk-popover" data-align="start">
  <input class="pk-input" value="PawKit" />
</div>`,

	dialog: `<button class="pk-button" data-variant="surface" commandfor="confirm-del" command="show-modal">
  {tx("删除项目", "Delete project")}
</button>
<dialog id="confirm-del" class="pk-dialog" closedby="any">
  <h2 class="pk-dialog-title">{tx("删除「PawKit」？", "Delete “PawKit”?")}</h2>
  <p class="pk-dialog-description">{tx("里面的组件与配置都会一并清空，无法撤销。", "Everything inside goes with it. This can’t be undone.")}</p>
  <div style="margin-top:20px;display:flex;justify-content:flex-end;gap:8px">
    <button class="pk-button" data-variant="ghost" commandfor="confirm-del" command="close">{tx("取消", "Cancel")}</button>
    <button class="pk-button" data-variant="danger" commandfor="confirm-del" command="close">{tx("删除", "Delete")}</button>
  </div>
</dialog>`,

	"fluid-hover": `<pk-fluid rest style="flex-direction:column;width:192px">
  <a href="#inbox" aria-current="page">{tx("收件箱", "Inbox")}</a>
  <a href="#drafts">{tx("草稿", "Drafts")}</a>
  <a href="#sent">{tx("已发送", "Sent")}</a>
</pk-fluid>`,
};
