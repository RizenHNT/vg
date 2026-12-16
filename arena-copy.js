export const ARENA_COPY = {
    zh: {
        undo:'撤销', redo:'重做', call:'登场', guard:'防御', start:'回合开始', lineup:'前列', last:'上次攻击',
        quick:'防御试算', extra:'还需盾值', current:'当前攻击', openGuard:'防御详情', shieldHint:'输入对手力量，查看挡下攻击还差多少盾。',
        guardHint:'每次加算 10,000，按 5,000 一档。', clear:'清空对手力量', blocked:'已挡下', pgActive:'完全防御中',
        show:'展示攻击', rotate:'翻转', preview:'预计攻击', total:'合计', boostTotal:'含支援',
        triggerLabels:{critical:'暴击',draw:'抽牌',front:'前列',heal:'治疗',over:'超触发'},
        guide:'操作说明', awake:'屏幕常亮', awakeFail:'无法保持常亮，请检查设备设置。', resume:'上次对局已保留',
        saveIssue:'存档失败，请保持页面打开。', battleTips:[
            '点空位的 ＋ 选择登场等级。点力量改数值，点 G 改等级。长按后防者可以换位。',
            '先点触发，再点对象。暴击依次选力量和暴击对象。触发不自动扣牌，前列只加给场上单位。',
            '点每列合计可向对手展示力量和暴击。点攻击后，参战单位会横置。',
            '展开防御，长按单位拖到 G 区截击。试算只考虑力量和盾值，相同力量仍命中。',
            '可撤销或重做本页最近 40 步。电脑支持 Ctrl / ⌘ + Z 和 Shift + Z。刷新或重置会清空这份操作记录。'
        ],
    },
    ja: {
        undo:'元に戻す', redo:'やり直す', call:'コール', guard:'ガード', start:'ターン開始', lineup:'前列', last:'直前の攻撃',
        quick:'ガード計算', extra:'追加シールド', current:'現在', openGuard:'ガード詳細', shieldHint:'相手のパワーを入力すると、必要なシールドを計算できます。',
        guardHint:'1回につき＋10,000、5,000刻みで計算。', clear:'相手のパワーをクリア', blocked:'ガード成立', pgActive:'完全ガード中',
        show:'相手に見せる', rotate:'上下反転', preview:'攻撃時のパワー', total:'合計', boostTotal:'ブースト込み',
        triggerLabels:{critical:'クリティカル',draw:'ドロー',front:'フロント',heal:'ヒール',over:'オーバー'},
        guide:'使い方', awake:'画面を常時点灯', awakeFail:'常時点灯にできません。端末の設定をご確認ください。', resume:'前のファイトを保存済み',
        saveIssue:'保存できません。ページを閉じずにプレイしてください。', battleTips:[
            '空きサークルの＋でグレードを選んでコール。パワーやGをタップして変更。リアガードを長押しすると移動できます。',
            'トリガーをタップして対象を選択。クリティカルはパワー、クリティカルの順です。残り枚数は手動で管理します。',
            '各列の合計をタップすると相手に数値を見せられます。アタックすると参加したユニットがレストします。',
            'ガードを開き、ユニットを長押ししてGにドラッグするとインターセプト。同じパワーならヒットします。',
            '直近40回の操作を元に戻せます。Ctrl / ⌘ + Z、再実行はShiftを追加。再読み込みやリセットで操作履歴は消えます。'
        ],
    },
    en: {
        undo:'Undo', redo:'Redo', call:'Call', guard:'Guard', start:'Start turn', lineup:'Front', last:'Last attack',
        quick:'Guard calculator', extra:'Shield needed', current:'Current', openGuard:'Guard details', shieldHint:'Enter the incoming power to check how much more shield you need.',
        guardHint:'Each step adds 10,000 power. Shield rounds up in 5,000s.', clear:'Clear incoming attack', blocked:'Guarded', pgActive:'PG active',
        show:'Show opponent', rotate:'Flip view', preview:'Attack preview', total:'Total', boostTotal:'Boosted',
        triggerLabels:{critical:'Critical',draw:'Draw',front:'Front',heal:'Heal',over:'Over'},
        guide:'Quick guide', awake:'Keep screen on', awakeFail:'Screen lock unavailable. Check your device settings.', resume:'Last game saved',
        saveIssue:'Unable to save. Keep this page open.', battleTips:[
            'Tap + to call by grade. Tap power or G to edit. Hold a rear-guard to move it.',
            'Pick a trigger and then its target. Assign power first for critical triggers. Track remaining cards manually.',
            'Tap a column total to show your opponent. Attacking rests the participating units.',
            'Expand Guard, then hold and drag a unit to G to intercept. Equal power hits.',
            'Undo up to 40 actions with Ctrl / ⌘ + Z. Add Shift to redo. Reloading or resetting clears this history.'
        ],
    },
};
