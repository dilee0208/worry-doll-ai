import React, { useEffect, useMemo, useState } from "react";
import * as htmlToImage from "html-to-image";

type Lang = "KR" | "EN";
type KRLevel = "상" | "중" | "하";
type ENLevel = "High" | "Middle" | "Low";
type Level = KRLevel | ENLevel;

type TextPackKR = {
  privacy: string;
  empathy: string[];
  insight: string[];
  guide: string[];
  close: string[];
  level: Record<KRLevel, string[]>;
};

type TextPackEN = {
  privacy: string;
  empathy: string[];
  insight: string[];
  guide: string[];
  close: string[];
  level: Record<ENLevel, string[]>;
};

const TEXT: { KR: TextPackKR; EN: TextPackEN } = {
  KR: {
    privacy: "입력 내용은 서버로 전송되지 않고, 이 브라우저에만 저장됩니다.",
    empathy: [
      "마음이 꽤 오래 흔들리고 있네요.",
      "쉽게 잊히지 않는 고민이군요.",
      "마음 한켠이 계속 무겁게 느껴지네요.",
      "지금 상황이 꽤 신경 쓰이는 것 같아요.",
      "생각이 계속 이어지는 상태군요.",
      "혼자 감당하기엔 벅찬 느낌이에요.",
      "마음이 자꾸만 멈추지 않네요.",
      "신경이 계속 곤두선 상태입니다.",
      "고민이 마음에 오래 머물러 있네요.",
      "오늘 하루가 걱정으로 시작된 것 같아요.",
      "마음이 복잡하게 얽혀 있네요.",
      "계속 신경이 쓰이는 상태입니다.",
      "조금은 지쳐서 숨 고르기가 필요해 보여요.",
      "혼자서 계속 고민하셨군요.",
      "책임감 때문에 마음이 무거운가 보네요.",
      "오래된 걱정이 다시 떠오르고 있네요.",
      "하루 종일 마음이 붙들려 있었겠어요.",
      "고민이 머릿속에서 계속 맴도네요.",
      "지금 상태가 쉽게 풀릴 것 같지 않아요.",
      "마음속에서 고민이 계속 회전하고 있네요.",
      "조금은 지친 마음으로 하루를 보내셨군요.",
      "마음의 부담이 꽤 오래 지속되고 있네요.",
      "신경이 계속 곤두서 있는 상태예요.",
      "고민이 하루를 무겁게 만드는군요.",
      "마음이 정리되지 않은 느낌이네요.",
      "생각이 계속 마음을 지배하고 있네요.",
      "마음을 잠시 내려놓을 필요가 있어 보여요.",
      "반복되는 걱정이 있군요.",
      "지금 마음 상태가 꽤 민감해 보여요.",
      "혼자가 아니라는 걸 기억하세요.",
      "쉽지 않은 고민이라는 게 느껴집니다.",
      "마음이 꽤 오래 붙들려 있어요.",
      "가볍게 넘길 걱정은 아니에요.",
      "책임감이 느껴지는 고민입니다.",
      "지금 마음이 꽤 복잡해 보여요.",
      "불안감이 오래 지속되는 상태예요.",
      "조금은 마음이 지친 상태 같아요.",
      "당신의 마음을 충분히 이해해요.",
      "이 고민이 하루를 무겁게 하는군요.",
      "마음을 천천히 풀어가도 괜찮아요.",
      "오늘 하루가 걱정으로 시작했군요.",
      "이 마음이 오래 가고 있네요.",
      "어쩌면 고민이 생각보다 깊습니다.",
      "마음속에서 계속 맴도는 느낌이네요.",
      "조금은 지친 하루였겠어요.",
      "이 문제 때문에 신경이 쓰이네요.",
      "혼자서 이렇게 고민하고 계셨군요.",
      "마음을 조금 내려놓는 게 필요합니다.",
      "걱정이 반복되는 패턴이 있네요.",
      "이 고민을 쉽게 넘기긴 어려운 상태예요.",
      "오늘 마음이 꽤 무거운가 보네요.",
      "마음의 짐이 계속 쌓여 있군요.",
      "생각이 멈추지 않는 상태입니다.",
      "마음이 정리되지 않은 상태네요.",
      "조금은 쉬어야 하는 순간이에요.",
      "오늘은 마음이 복잡한 날입니다.",
      "걱정이 오래 지속되고 있네요.",
      "지금 마음이 계속 신경 쓰이는 상태예요.",
      "마음을 충분히 이해합니다.",
      "혼자가 아니니 조금 안심하세요.",
    ],
    insight: [
      "마음이 복잡할수록 판단이 흐려질 수 있어요.",
      "지금은 분석보다 관찰이 필요한 시점입니다.",
      "결정보다 과정을 먼저 살펴보세요.",
      "작은 성공부터 쌓아가는 게 좋아요.",
      "생각이 계속 맴돌 때는 한 걸음 뒤로 물러서보세요.",
      "지금은 조급해하지 않고 천천히 보는 게 중요합니다.",
      "현재 상황을 객관적으로 바라보는 게 필요해요.",
      "머릿속 걱정을 기록하면 정리가 됩니다.",
      "지금은 변화보다는 안정이 중요한 시점입니다.",
      "상황을 단계별로 나눠 분석해보세요.",
      "혼란스러운 생각은 잠시 멈추고 정리하세요.",
      "현재를 있는 그대로 받아들이는 연습이 필요합니다.",
      "작은 선택부터 실행해보는 게 좋아요.",
      "지금은 큰 결정보다는 작은 행동이 중요합니다.",
      "오늘 하루의 패턴을 돌아보세요.",
      "마음이 흔들릴수록 기록이 도움이 됩니다.",
      "단계별로 접근하면 부담이 줄어요.",
      "오늘은 결과보다 과정을 중요시하세요.",
      "신경 쓰이는 패턴을 파악해보세요.",
      "지금은 내면의 목소리를 들을 시간입니다.",
      "생각이 반복될 때는 우선순위를 정해보세요.",
      "마음이 복잡하면 잠시 휴식을 취하세요.",
      "분석보다는 관찰이 현재는 효율적입니다.",
      "상황을 조금 더 객관적으로 보는 게 좋아요.",
      "작은 변화부터 시도하며 방향을 잡아보세요.",
      "오늘은 자신에게 관대해지는 날로 삼으세요.",
      "고민을 단계적으로 나누어 생각해보세요.",
      "지금은 심리적 에너지를 아끼는 게 중요합니다.",
      "혼란스러워도 차근차근 정리하면 됩니다.",
      "마음의 짐을 기록하며 가벼워지도록 해보세요.",
      "불확실성이 생각을 반복시키고 있어요.",
      "지금은 압박이 큰 구간입니다.",
      "에너지 소모가 많은 시점입니다.",
      "결정이 쉽지 않은 상황이네요.",
      "생각이 계속 머리 속을 맴돌아요.",
      "현재는 관찰과 분석이 필요한 시간입니다.",
      "바로 답을 찾기보다 여유가 필요합니다.",
      "작은 성공부터 차근히 쌓아보세요.",
      "지금은 결과보다 과정이 중요해요.",
      "조금 더 신중히 접근하는 게 좋아요.",
      "결과보다는 과정이 중요합니다.",
      "마음을 조절하며 천천히 살펴보세요.",
      "압박감 때문에 집중이 흐트러질 수 있어요.",
      "속도를 조금 늦추고 관찰하세요.",
      "지금은 에너지를 아껴야 하는 시간입니다.",
      "오늘은 큰 결정보다는 작은 선택이 중요해요.",
      "머릿속 생각을 하나씩 정리해보세요.",
      "현재 상황을 있는 그대로 바라보세요.",
      "걱정을 분석하고 패턴을 찾아보세요.",
      "오늘은 자기 자신에게 관대해지세요.",
      "이 고민을 단계별로 나눠보세요.",
      "마음을 정리하는 시간이 필요합니다.",
      "오늘은 결과보다 과정을 중요시하세요.",
      "한 걸음 물러서서 관찰하세요.",
      "현재 상황을 조금 더 객관적으로 보세요.",
      "작은 변화부터 시작하세요.",
      "혼란스러운 마음을 기록해보세요.",
      "오늘의 상황을 천천히 살펴보세요.",
      "조금씩 정리해나가면 됩니다.",
      "오늘 마음이 안정되도록 해보세요.",
    ],
    guide: [
      "오늘 할 일을 한 가지로 제한해보세요.",
      "속도를 조금 늦추고 진행하세요.",
      "완벽함보다 실천을 우선하세요.",
      "작은 성취를 매일 기록해보세요.",
      "오늘은 절반만 해도 충분합니다.",
      "호흡을 깊게 하고 잠시 쉬어가세요.",
      "걱정을 글로 정리해보세요.",
      "신뢰할 사람에게 마음을 털어놓으세요.",
      "행동을 작은 단위로 나눠보세요.",
      "중요한 일부터 순서대로 처리하세요.",
      "마음을 정리할 시간을 계획해보세요.",
      "오늘 가능한 작은 일부터 시작하세요.",
      "속도를 조절하며 목표를 실행하세요.",
      "완벽보다 지금 가능한 것을 선택하세요.",
      "하루 목표 하나에 집중해보세요.",
      "짧은 휴식으로 마음을 안정시키세요.",
      "걱정을 나누어 부담을 줄이세요.",
      "느리게 진행하며 천천히 해결하세요.",
      "작은 변화를 실천해보세요.",
      "자신에게 다정한 말을 건네보세요.",
      "계획을 세분화해 단계별로 진행하세요.",
      "순서대로 중요한 일을 처리하세요.",
      "걱정을 글로 적으며 정리하세요.",
      "마음을 조금씩 풀어가세요.",
      "작은 성취를 스스로 칭찬하세요.",
      "자신에게 여유를 주세요.",
      "오늘 목표를 하나로 제한하세요.",
      "잠시 쉬며 마음을 재정비하세요.",
      "이야기할 사람에게 고민을 나누세요.",
      "작은 보상으로 자신을 격려하세요.",
      "한 가지만 먼저 정리하세요.",
      "속도를 조금 낮춰보세요.",
      "완벽보다 진행이 중요합니다.",
      "작은 성취를 기록하세요.",
      "오늘은 절반만 해도 충분합니다.",
      "호흡을 깊게 하고 잠시 쉬어가세요.",
      "걱정을 글로 써보는 것도 좋아요.",
      "친구나 가족에게 이야기해보세요.",
      "작은 행동부터 시작해보세요.",
      "우선순위를 하나씩 확인하세요.",
      "마음을 정리할 시간을 가져보세요.",
      "오늘 할 수 있는 작은 일부터 시작하세요.",
      "속도를 조절하며 진행하세요.",
      "완벽함보다 현재 가능한 걸 선택하세요.",
      "오늘은 하나의 목표에 집중하세요.",
      "짧은 휴식으로 마음을 안정시키세요.",
      "걱정을 나눠보는 시간을 가져보세요.",
      "조금은 느리게, 천천히 진행하세요.",
      "작은 변화를 시도해보세요.",
      "자신에게 친절하게 말해보세요.",
      "오늘 계획을 세분화해보세요.",
      "중요한 일부터 순서대로 처리하세요.",
      "걱정을 글로 적어보세요.",
      "조금씩 정리하며 마음을 풀어보세요.",
      "오늘은 작은 성취를 칭찬하세요.",
      "자기 자신에게 여유를 주세요.",
      "하루 목표를 한 가지로 제한해보세요.",
      "조금 쉬면서 마음을 재정비하세요.",
      "걱정을 나눌 사람에게 이야기해보세요.",
      "작은 보상을 통해 자신을 격려하세요.",
    ],
    close: [
      "오늘 하루 수고 많으셨어요.",
      "지금 마음을 잠시 내려놓아도 괜찮아요.",
      "혼자가 아니니 안심하세요.",
      "오늘은 여기까지 해도 충분합니다.",
      "마음이 조금 편안해지길 바랍니다.",
      "하루의 끝에 깊게 숨을 고르세요.",
      "지금 그대로도 충분히 괜찮아요.",
      "오늘은 자신을 칭찬해보세요.",
      "마음을 잠시 비워도 괜찮습니다.",
      "걱정은 나누면 가벼워집니다.",
      "하루를 잘 버텨낸 자신을 칭찬하세요.",
      "마음을 조금 풀고 쉬어가세요.",
      "부담은 나눌수록 줄어듭니다.",
      "스스로 위로해도 좋습니다.",
      "오늘 하루의 수고를 인정하세요.",
      "하루를 잘 마무리해보세요.",
      "이 순간 숨을 깊게 들이쉬세요.",
      "마음을 조금 비워내세요.",
      "오늘 작은 성취만으로도 충분합니다.",
      "내일을 위해 에너지를 남겨두세요.",
      "걱정을 잠시 내려놓고 휴식을 취하세요.",
      "한 걸음씩 천천히 나아가세요.",
      "마음 안정 시간을 가져보세요.",
      "작은 성취를 스스로 칭찬하세요.",
      "오늘은 무리하지 않아도 됩니다.",
      "지금 마음 상태를 그대로 받아들이세요.",
      "내일을 위해 오늘 마음을 정리하세요.",
      "짧은 휴식이 큰 힘이 됩니다.",
      "마음을 느리게 쉬어가세요.",
      "오늘 하루를 잘 마무리했음을 기억하세요.",
      "걱정인형이 오늘 옆에 있을게요.",
      "혼자가 아닙니다.",
      "지금도 충분합니다.",
      "오늘은 여기까지면 충분합니다.",
      "당신의 마음이 조금 편안해지길 바랍니다.",
      "하루의 끝에 숨을 고르세요.",
      "지금 그대로도 괜찮아요.",
      "오늘은 스스로를 칭찬해보세요.",
      "마음을 잠시 내려놓아도 좋아요.",
      "걱정은 나눌수록 가벼워집니다.",
      "오늘 하루도 잘 버텼습니다.",
      "지금 마음을 조금 풀어주세요.",
      "걱정을 나누면 부담이 줄어요.",
      "스스로를 위로해도 괜찮습니다.",
      "오늘 하루 수고 많았어요.",
      "하루를 잘 마무리해보세요.",
      "지금 이 순간 숨을 고르세요.",
      "마음을 조금 비워보세요.",
      "오늘은 작은 성취만으로도 충분합니다.",
      "내일을 위한 에너지를 남겨두세요.",
      "걱정을 잠시 내려놓고 휴식을 가져보세요.",
      "오늘 한 걸음씩 나아가 보세요.",
      "마음을 안정시키는 시간을 가져보세요.",
      "작은 성취를 스스로 칭찬하세요.",
      "오늘은 무리하지 않아도 됩니다.",
      "지금 마음 상태를 받아들이세요.",
      "내일을 위해 오늘 마음을 정리하세요.",
      "작은 휴식이 큰 힘이 됩니다.",
      "마음을 느리게, 천천히 쉬어가세요.",
      "오늘 하루를 잘 마무리했어요.",
    ],
    level: {
      상: [
        "마음의 압박이 매우 강하게 느껴집니다.",
        "긴장감이 최고조에 달한 상태입니다.",
        "정서적 부담이 큰 시점입니다.",
        "심리적 압박감이 상당히 높습니다.",
        "마음이 꽉 막힌 느낌입니다.",
        "강한 스트레스가 지속되고 있습니다.",
        "감정이 격하게 흔들리는 상태입니다.",
        "불안이 심하게 느껴집니다.",
        "마음이 매우 무겁게 눌린 상태예요.",
        "긴장이 심해 집중이 어려운 상태입니다.",
        "심리적 압력이 매우 높은 시점입니다.",
        "마음이 안정되지 않는 상태입니다.",
        "부담감이 극도로 높아져 있어요.",
        "불안과 긴장이 함께 지속되고 있습니다.",
        "감정 조절이 어려운 상태입니다.",
        "스트레스가 심하게 느껴지는 시점입니다.",
        "마음이 꽉 조여 숨이 막히는 느낌입니다.",
        "심리적 긴장 상태가 강하게 나타납니다.",
        "내면이 혼란스럽고 불안정합니다.",
        "긴장감과 압박이 최고조입니다.",
        "감정의 파도가 높게 일고 있습니다.",
        "마음이 많이 흔들리고 있는 상태입니다.",
        "스트레스가 상당히 축적되어 있습니다.",
        "불안감이 매우 높습니다.",
        "심리적 부담이 극도로 느껴집니다.",
        "마음이 꽉 막혀 있어 쉽게 풀리지 않습니다.",
        "압박감 때문에 움직임이 제한된 느낌입니다.",
        "긴장이 심해서 판단이 흐려질 수 있어요.",
        "마음 상태가 매우 예민합니다.",
        "극도의 부담감이 지속되고 있습니다.",
      ],
      중: [
        "신경이 계속 쓰이는 상태입니다.",
        "중간 정도의 불안이 느껴집니다.",
        "마음이 계속 신경 쓰이는 상태예요.",
        "약간의 긴장이 느껴집니다.",
        "주의가 필요한 시점입니다.",
        "불안이 가볍게 지속되고 있어요.",
        "마음이 조금 산만한 상태입니다.",
        "신경이 예민해진 상태예요.",
        "생각이 반복되는 상태입니다.",
        "마음이 정리되지 않은 상태입니다.",
        "집중이 약간 흐트러진 상태예요.",
        "긴장감이 적당히 존재합니다.",
        "마음의 부담이 중간 정도입니다.",
        "주의가 필요한 정도의 불안입니다.",
        "마음이 약간 흔들리고 있습니다.",
        "신경이 계속 곤두선 상태예요.",
        "중간 정도로 마음이 무겁습니다.",
        "생각이 자꾸 떠오르는 상태입니다.",
        "마음이 완전히 안정적이지 않습니다.",
        "신경이 약간 예민한 상태예요.",
        "약간의 긴장이 존재합니다.",
        "마음이 조금 혼란스러워요.",
        "불안이 가볍게 지속되는 상태입니다.",
        "신경이 조금 예민하게 반응합니다.",
        "마음이 중간 정도로 부담됩니다.",
        "생각이 완전히 정리되지 않았어요.",
        "약간의 심리적 압박이 있습니다.",
        "마음이 약간 흔들리고 있는 상태입니다.",
        "주의가 필요한 상태입니다.",
        "중간 정도의 긴장감이 있습니다.",
      ],
      하: [
        "가벼운 걱정 정도입니다.",
        "약간 신경이 쓰이는 상태예요.",
        "크게 부담되지 않는 상태입니다.",
        "약한 긴장이 느껴집니다.",
        "마음이 안정된 상태입니다.",
        "걱정이 미세하게 존재합니다.",
        "큰 스트레스는 없습니다.",
        "마음이 편안한 상태예요.",
        "신경이 약간 거슬리는 정도입니다.",
        "가벼운 신경 쓰임이 있는 상태입니다.",
        "부담감이 거의 없는 상태입니다.",
        "마음이 안정적으로 느껴집니다.",
        "걱정이 미약한 상태예요.",
        "큰 영향을 주지 않는 상태입니다.",
        "편안하게 하루를 보낼 수 있는 상태입니다.",
        "부담이 적은 상태입니다.",
        "약간의 신경 쓰임만 있습니다.",
        "마음이 대체로 안정적입니다.",
        "걱정이 거의 없는 상태입니다.",
        "약간의 긴장감만 존재합니다.",
        "부담이 가볍게 느껴집니다.",
        "마음이 편안하게 흐르고 있습니다.",
        "약한 불안감만 존재합니다.",
        "신경 쓰임이 미미한 상태입니다.",
        "걱정이 크지 않은 상태입니다.",
        "마음이 안정된 하루입니다.",
        "크게 신경 쓰일 일이 없습니다.",
        "가볍게 마음이 움직이는 정도입니다.",
        "대체로 편안한 상태입니다.",
        "마음이 안정되고 차분한 상태입니다.",
      ],
    },
  },
  EN: {
    empathy: [
      "I can feel that your mind has been unsettled for a while.",
      "This worry doesn’t fade easily.",
      "A part of your heart feels heavy.",
      "It seems like this situation is weighing on you.",
      "Thoughts keep circling in your mind.",
      "It might feel overwhelming to handle this alone.",
      "Your mind seems restless.",
      "Your nerves are on edge.",
      "This concern has been lingering for a long time.",
      "It seems like your day started with worries.",
      "Your mind is quite tangled.",
      "You’ve been feeling concerned continuously.",
      "It seems like you need a moment to catch your breath.",
      "You’ve been carrying this alone, haven’t you?",
      "Responsibility seems to weigh on your heart.",
      "Old worries are resurfacing.",
      "You must have felt held by this thought all day.",
      "The worry keeps revolving in your mind.",
      "It doesn’t seem easy to let this go right now.",
      "The thought keeps spinning in your head.",
      "It looks like you’ve had a tiring day.",
      "Your emotional burden has lasted for quite a while.",
      "Your nerves seem constantly alert.",
      "This concern is weighing down your day.",
      "Your mind feels unsettled.",
      "Your thoughts are dominating your mind.",
      "It may help to let your mind rest a little.",
      "You seem caught in a recurring pattern of worry.",
      "Your current emotional state seems delicate.",
      "Remember, you’re not alone.",
      "I can feel how heavy this has been for you.",
      "This isn’t a small passing worry.",
      "You’ve been holding this quietly.",
      "Your feelings are valid and understandable.",
      "It’s natural to feel anxious about this.",
      "You’ve been thinking about this for a long time.",
      "It seems like this worry has been weighing on you.",
      "I can sense the responsibility in your concern.",
      "This is a concern that touches the heart.",
      "You’re doing your best to handle this situation.",
      "Today started with this worry, I see.",
      "This feeling has been lasting for a while.",
      "Perhaps this worry is deeper than it seems.",
      "Your thoughts seem to loop repeatedly.",
      "It looks like you’ve had a tiring day.",
      "This issue is taking up your mental space.",
      "You’ve been dealing with this on your own.",
      "It might be time to ease your mind a bit.",
      "This worry seems to follow a pattern.",
      "It’s not easy to let this concern go.",
      "Your mind feels heavy today.",
      "The burden seems to be building up.",
      "Thoughts keep circling in your head.",
      "Your mind feels unsettled.",
      "You need a moment to rest.",
      "Today your mind is complicated.",
      "This worry has been lasting.",
      "Your mind keeps focusing on this.",
      "I understand your feelings fully.",
      "You are not alone, take comfort.",
    ],
    insight: [
      "When your mind is busy, judgment can be clouded.",
      "This is a moment for observation more than analysis.",
      "Focus on the process rather than the decision.",
      "Start by building small successes.",
      "Step back when thoughts keep circling.",
      "Take your time rather than rush.",
      "It’s important to see the situation objectively.",
      "Writing down your thoughts can help organize them.",
      "Stability is more important than change right now.",
      "Break the situation into steps and analyze each.",
      "Pause and organize when confused.",
      "Accept the present as it is.",
      "Try taking small actionable steps.",
      "Small actions matter more than big decisions today.",
      "Reflect on today’s patterns.",
      "When your mind is confused, recording thoughts helps.",
      "Approaching things step by step reduces burden.",
      "Value the process over the outcome today.",
      "Observe patterns in your worries.",
      "Listen to your inner voice.",
      "Prioritize when thoughts repeat.",
      "Take a break if your mind feels chaotic.",
      "Observation can be more effective than analysis.",
      "Try to see things more objectively.",
      "Start with small changes and guide your direction.",
      "Be gentle with yourself today.",
      "Divide your worries into manageable steps.",
      "Conserve psychological energy.",
      "Even confusion can be resolved gradually.",
      "Write down your burdens to lighten them.",
      "Uncertainty is draining your energy.",
      "This is a pressure moment.",
      "Your mind is overworking this.",
      "Decisions aren’t easy right now.",
      "Thoughts keep circling in your head.",
      "It’s a time for observation and reflection.",
      "Focus on the process, not the outcome.",
      "Small steps now will lead to clarity.",
      "Don’t rush answers, take a moment.",
      "Patience and care are required here.",
      "Process is more important than result now.",
      "Take a moment to regulate your mind.",
      "Pressure may distract your focus.",
      "Slow down and observe carefully.",
      "Energy conservation is needed today.",
      "Small decisions matter more than big ones.",
      "Organize your thoughts one by one.",
      "See the situation as it is.",
      "Analyze patterns in your worries.",
      "Be kind to yourself today.",
      "Break down your worry into steps.",
      "Take time to organize your mind.",
      "Focus on the process today.",
      "Step back and observe.",
      "View the situation objectively.",
      "Start with small changes.",
      "Record your confusion.",
      "Observe the situation calmly.",
      "Gradually organize your thoughts.",
      "Keep your mind stable today.",
    ],
    guide: [
      "Limit your focus to one thing today.",
      "Slow down your pace a little.",
      "Progress matters more than perfection.",
      "Record your small achievements.",
      "Doing half today is enough.",
      "Take deep breaths and pause for a moment.",
      "Writing down worries can help.",
      "Share your thoughts with someone you trust.",
      "Break actions into smaller steps.",
      "Handle important tasks in order.",
      "Schedule time to organize your mind.",
      "Start with small, achievable tasks.",
      "Adjust your pace as you go.",
      "Choose what’s possible over what’s perfect.",
      "Focus on one goal today.",
      "Take short breaks to calm your mind.",
      "Sharing worries reduces their weight.",
      "Move slowly and steadily.",
      "Try small changes.",
      "Speak kindly to yourself.",
      "Break your plan into detailed steps.",
      "Address tasks in the right order.",
      "Write down your worries to clear your mind.",
      "Gradually release your tension.",
      "Praise yourself for small achievements.",
      "Give yourself a moment of relaxation.",
      "Limit your goals to one today.",
      "Rest a little and recharge.",
      "Talk to someone about your worries.",
      "Encourage yourself with small rewards.",
      "Do one stabilizing action today.",
      "Slow down the pace slightly.",
      "Progress beats perfection.",
      "Record small achievements.",
      "Completing half today is enough.",
      "Take a deep breath and rest a bit.",
      "Writing down your worries can help.",
      "Talk to a friend or family member.",
      "Start with small actions first.",
      "Check your priorities one by one.",
      "Take time to organize your mind.",
      "Begin with what you can do today.",
      "Adjust your pace while proceeding.",
      "Choose what’s possible over perfection.",
      "Focus on one goal today.",
      "Short breaks can stabilize your mind.",
      "Share your worries for relief.",
      "Proceed slowly, step by step.",
      "Try a small change today.",
      "Speak kindly to yourself.",
      "Divide today’s plan into steps.",
      "Prioritize important tasks.",
      "Write down your worries.",
      "Gradually organize your mind.",
      "Praise yourself for small achievements.",
      "Give yourself some leeway.",
      "Limit your daily goals to one.",
      "Reboot your mind with a short rest.",
      "Talk to someone you trust.",
      "Reward yourself for small wins.",
    ],
    close: [
      "You did well today.",
      "It’s okay to put your mind down for a moment.",
      "You are not alone, remember that.",
      "It’s enough to stop here today.",
      "I hope your heart feels lighter.",
      "Take a deep breath at the end of the day.",
      "You’re fine just as you are.",
      "Praise yourself for today.",
      "Let your mind rest for a while.",
      "Sharing worries makes them lighter.",
      "Appreciate yourself for getting through the day.",
      "Take a moment to relax your mind.",
      "Sharing your burden reduces it.",
      "Comforting yourself is okay.",
      "Acknowledge today’s efforts.",
      "End your day peacefully.",
      "Take a deep breath at this moment.",
      "Empty your mind a little.",
      "Small achievements are enough today.",
      "Save energy for tomorrow.",
      "Rest your worries for a while.",
      "Take small steps forward today.",
      "Give yourself time to stabilize your mind.",
      "Celebrate small successes.",
      "No need to overdo it today.",
      "Accept your current state of mind.",
      "Prepare your mind today for tomorrow.",
      "Short breaks can give you great strength.",
      "Slow down and rest your mind.",
      "You finished today well.",
      "Your Worry-Doll is with you today.",
      "You are not alone in this moment.",
      "Today is enough, do not push too hard.",
      "Let yourself rest and recover.",
      "May your heart feel a bit lighter today.",
      "Take a breath and pause at the end of the day.",
      "It’s okay to feel as you do now.",
      "Give yourself some praise today.",
      "Set your worries aside for a while.",
      "Sharing your worries can make them lighter.",
      "You did well getting through today.",
      "Ease your mind a little now.",
      "Dividing worries makes them lighter.",
      "It’s okay to comfort yourself.",
      "You’ve worked hard today.",
      "Finish the day gently.",
      "Take a moment to breathe.",
      "Empty your mind a little.",
      "Small achievements today are enough.",
      "Save energy for tomorrow.",
      "Put down your worries and rest.",
      "Take a step forward today.",
      "Stabilize your mind now.",
      "Praise yourself for small progress.",
      "It’s okay not to push today.",
      "Accept your current feelings.",
      "Prepare your mind for tomorrow.",
      "Small breaks can bring big strength.",
      "Breathe slowly and relax today.",
      "You did well ending today.",
    ],
    level: {
      High: [
        "Your mind is under intense pressure.",
        "Tension is at its peak.",
        "Emotional burden is high.",
        "Psychological pressure is strong.",
        "Your mind feels tightly constrained.",
        "Stress is persistent and high.",
        "Emotions are strongly fluctuating.",
        "Anxiety is intense.",
        "Your mind feels heavily pressed.",
        "Concentration is difficult due to tension.",
        "Psychological pressure is at a maximum.",
        "Your mind is unsettled.",
        "Burden is extremely high.",
        "Anxiety and tension persist together.",
        "Emotional regulation is challenging.",
        "Stress feels severe.",
        "Your mind feels constricted and suffocated.",
        "High psychological tension is present.",
        "Inner confusion and instability are noticeable.",
        "Tension and pressure are at their highest.",
        "Emotional waves are intense.",
        "Your mind is strongly shaken.",
        "Stress is considerably accumulated.",
        "Anxiety level is very high.",
        "Psychological burden is extremely strong.",
        "Your mind feels blocked and hard to release.",
        "Pressure limits your actions.",
        "High tension may cloud judgment.",
        "Your mental state is very sensitive.",
        "Extreme pressure continues.",
      ],
      Middle: [
        "Your mind keeps noticing things.",
        "Anxiety is moderate.",
        "Your mind continues to feel concerned.",
        "Slight tension is present.",
        "Attention is needed.",
        "Anxiety persists lightly.",
        "Your mind is a little scattered.",
        "Nerves are somewhat sensitive.",
        "Thoughts repeat in your mind.",
        "Your mind feels unsettled.",
        "Concentration is slightly disturbed.",
        "Tension is moderately present.",
        "Emotional burden is moderate.",
        "Slight anxiety requires attention.",
        "Mind is slightly shaken.",
        "Nerves remain alert.",
        "Mind feels moderately heavy.",
        "Thoughts keep resurfacing.",
        "Mind is not fully stable.",
        "Nerves are a bit sensitive.",
        "Slight tension exists.",
        "Mind is slightly confused.",
        "Anxiety persists lightly.",
        "Nerves react mildly.",
        "Mind feels moderately burdened.",
        "Thoughts are not fully organized.",
        "Slight psychological pressure is present.",
        "Mind is slightly shaken.",
        "Attention is required.",
        "Moderate tension is noticeable.",
      ],
      Low: [
        "Worry is light.",
        "Slightly on your mind.",
        "Not a significant burden.",
        "Mild tension is felt.",
        "Mind is stable.",
        "Minimal worry is present.",
        "No major stress.",
        "Mind feels calm.",
        "Slight irritation is noticed.",
        "Minor concern exists.",
        "Burden is almost none.",
        "Mind is peaceful.",
        "Tiny worry exists.",
        "Doesn’t affect much.",
        "Can spend the day comfortably.",
        "Low burden.",
        "Minimal nerves noticed.",
        "Mind feels generally stable.",
        "Almost no worry.",
        "Slight tension only.",
        "Light burden is felt.",
        "Mind flows calmly.",
        "Weak anxiety is present.",
        "Minimal irritation.",
        "Worry is not strong.",
        "Mind is stable today.",
        "Not much to be concerned about.",
        "Mind moves lightly.",
        "Mostly calm state.",
        "Mind is stable and peaceful.",
      ],
    },
  },
};

// ---------- 유틸 ----------
function todayKey(): string {
  return new Date().toISOString().slice(0, 10).replace(/-/g, "");
}

function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function pick(arr: string[], seed: number, o: number = 0): string {
  return arr[Math.floor(seededRandom(seed + o) * arr.length)];
}

// ---------- 사용 횟수 ----------
function getTodayCount(): number {
  return Number(localStorage.getItem("worryCnt_" + todayKey()) || 0);
}

function addCount(): void {
  localStorage.setItem("worryCnt_" + todayKey(), String(getTodayCount() + 1));
}

// ---------- 방문자(로컬 고유 방문자 느낌) ----------
function getDailyVisitors(): number {
  return Number(localStorage.getItem("visitors_" + todayKey()) || 0);
}

function markVisitOncePerDay(): void {
  const key = "visited_" + todayKey();
  const already = localStorage.getItem(key);
  if (already) return;

  localStorage.setItem(key, "1");
  localStorage.setItem(
    "visitors_" + todayKey(),
    String(getDailyVisitors() + 1)
  );
}

type ReportResult = { text: string; remain: number };

export default function App() {
  const DAILY_LIMIT = 3;

  const [birth, setBirth] = useState<string>("");
  const [worry, setWorry] = useState<string>("");
  const [lang, setLang] = useState<Lang>("KR");
  const [level, setLevel] = useState<Level>("중");
  const [result, setResult] = useState<ReportResult | null>(null);
  const [visitors, setVisitors] = useState<number>(0);

  const t = useMemo(() => (lang === "KR" ? TEXT.KR : TEXT.EN), [lang]);

  // 초기 로드
  useEffect(() => {
    const b = localStorage.getItem("savedBirth");
    if (b) setBirth(b);

    markVisitOncePerDay();
    setVisitors(getDailyVisitors());
  }, []);

  // 언어 변경 시 레벨 자동 매핑
  useEffect(() => {
    if (lang === "EN") {
      setLevel((prev) => {
        if (prev === "상") return "High";
        if (prev === "중") return "Middle";
        if (prev === "하") return "Low";
        return prev;
      });
    } else {
      setLevel((prev) => {
        if (prev === "High") return "상";
        if (prev === "Middle") return "중";
        if (prev === "Low") return "하";
        return prev;
      });
    }
  }, [lang]);

  function saveBirth(): void {
    localStorage.setItem("savedBirth", birth);
    alert(lang === "KR" ? "생년월일이 저장되었어요" : "Birthdate saved!");
  }

  function getSeed(): number {
    return hash(birth + worry + todayKey());
  }

  function buildReport(): string {
    const s = getSeed();

    if (lang === "KR") {
      const lv = level as KRLevel;
      return `
${pick(TEXT.KR.empathy, s, 1)}
${pick(TEXT.KR.level[lv], s, 2)}

${pick(TEXT.KR.insight, s, 3)}

${pick(TEXT.KR.guide, s, 4)}

${pick(TEXT.KR.close, s, 5)}
`.trim();
    }

    const lv = level as ENLevel;
    return `
${pick(TEXT.EN.empathy, s, 1)}
${pick(TEXT.EN.level[lv], s, 2)}

${pick(TEXT.EN.insight, s, 3)}

${pick(TEXT.EN.guide, s, 4)}

${pick(TEXT.EN.close, s, 5)}
`.trim();
  }

  function run(): void {
    if (!birth) {
      alert(lang === "KR" ? "생년월일을 입력해주세요" : "Please enter birthdate");
      return;
    }

    if (worry.length < 5 || worry.length > 50) {
      alert(lang === "KR" ? "걱정은 5~50자로 입력해주세요" : "Worry must be 5~50 characters");
      return;
    }

    const todayCount = getTodayCount();
    if (todayCount >= DAILY_LIMIT) {
      alert(
        lang === "KR"
          ? `오늘은 ${DAILY_LIMIT}회 모두 사용했어요 🌙`
          : `You've reached the ${DAILY_LIMIT}-times daily limit 🌙`
      );
      return;
    }

    addCount();
    const newCount = todayCount + 1;

    setResult({
      text: buildReport(),
      remain: DAILY_LIMIT - newCount,
    });
  }

  function share(): void {
    if (!result) return;
    navigator.clipboard.writeText(result.text);
    alert(lang === "KR" ? "리포트가 복사되었습니다" : "Report copied!");
  }

  function saveImage(): void {
    if (!result) return;
    const node = document.getElementById("resultCard");
    if (!node) return;

    htmlToImage.toPng(node).then((dataUrl: string) => {
      const a = document.createElement("a");
      a.download = "worry-report.png";
      a.href = dataUrl;
      a.click();
    });
  }

  const usedToday = getTodayCount();

  return (
    <div style={wrap}>
      <div style={card}>
        {/* ✅ 상단 작은 방문자 표시 */}
        <div style={topVisitorBar}>
          {lang === "KR" ? `오늘 방문자 : ${visitors}` : `Today's visitors : ${visitors}`}
        </div>

        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?fit=crop&w=400&h=200"
          alt="nature"
          style={{ width: "100%", borderRadius: 12, marginBottom: 12 }}
        />

        <h2 style={{ textAlign: "center" }}>
          {lang === "KR" ? "너만의 AI 걱정인형" : "Worry-Doll AI"}
        </h2>

        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 12 }}>
          <button
            style={{
              ...langBtn,
              backgroundColor: lang === "KR" ? "#5b5bd6" : "#fff",
              color: lang === "KR" ? "white" : "black",
            }}
            onClick={() => setLang("KR")}
          >
            KR
          </button>
          <button
            style={{
              ...langBtn,
              backgroundColor: lang === "EN" ? "#5b5bd6" : "#fff",
              color: lang === "EN" ? "white" : "black",
            }}
            onClick={() => setLang("EN")}
          >
            EN
          </button>
        </div>

        <label>{lang === "KR" ? "생년월일" : "Birthdate"}</label>
        <input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} style={input} />
        <button style={subBtn} onClick={saveBirth}>
          {lang === "KR" ? "저장" : "Save"}
        </button>

        <label>{lang === "KR" ? "오늘의 걱정 (5~50자)" : "Today's Worry (5–50 chars)"}</label>
        <textarea value={worry} onChange={(e) => setWorry(e.target.value)} style={textarea} />
        <div style={{ fontSize: 12, textAlign: "right" }}>{worry.length}/50</div>

        <label>{lang === "KR" ? "걱정 강도" : "Worry Level"}</label>
        <select value={level} onChange={(e) => setLevel(e.target.value as Level)} style={input}>
          {lang === "KR" ? (
            <>
              <option value="하">하</option>
              <option value="중">중</option>
              <option value="상">상</option>
            </>
          ) : (
            <>
              <option value="Low">Low</option>
              <option value="Middle">Middle</option>
              <option value="High">High</option>
            </>
          )}
        </select>

        <button style={mainBtn} onClick={run}>
          {lang === "KR" ? "리포트 생성" : "Generate Report"} ({usedToday}/{DAILY_LIMIT})
        </button>

        {result && (
          <div id="resultCard" style={resultBox}>
            <h3>{lang === "KR" ? "오늘의 마음 리포트" : "Today's Worry Report"}</h3>
            <div style={{ whiteSpace: "pre-line" }}>{result.text}</div>

            <div style={{ marginTop: 10 }}>
              {lang === "KR" ? `남은 횟수: ${result.remain}` : `Remaining today: ${result.remain}`}
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button style={subBtn} onClick={share}>
                {lang === "KR" ? "복사" : "Copy"}
              </button>
              <button style={subBtn} onClick={saveImage}>
                {lang === "KR" ? "이미지 저장" : "Save Image"}
              </button>
            </div>
          </div>
        )}

        {/* 개인정보 안내 */}
        <div style={footerNote}>
          {lang === "KR" ? `KR: ${TEXT.KR.privacy}` : `EN: ${TEXT.EN.privacy}`}
        </div>
      </div>
    </div>
  );
}

/* ---------- 스타일 ---------- */
const wrap: React.CSSProperties = {
  minHeight: "100vh",
  background: "#f4f6fb",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: 16,
};

const card: React.CSSProperties = {
  width: 380,
  maxWidth: "100%",
  background: "white",
  padding: 24,
  borderRadius: 18,
  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  gap: 10,
};

const topVisitorBar: React.CSSProperties = {
  fontSize: 11,
  color: "#555",
  background: "#f7f7ff",
  border: "1px solid #ececff",
  padding: "6px 10px",
  borderRadius: 12,
  textAlign: "center",
  marginBottom: 10,
};

const input: React.CSSProperties = {
  padding: 10,
  borderRadius: 10,
  border: "1px solid #ddd",
};

const textarea: React.CSSProperties = {
  padding: 10,
  borderRadius: 10,
  border: "1px solid #ddd",
  height: 90,
  resize: "none",
};

const mainBtn: React.CSSProperties = {
  marginTop: 10,
  padding: 12,
  borderRadius: 12,
  border: "none",
  background: "#5b5bd6",
  color: "white",
  fontWeight: 600,
  cursor: "pointer",
};

const subBtn: React.CSSProperties = {
  padding: 8,
  borderRadius: 10,
  border: "1px solid #ddd",
  background: "white",
  cursor: "pointer",
};

const langBtn: React.CSSProperties = {
  padding: "6px 16px",
  borderRadius: 10,
  border: "1px solid #ddd",
  cursor: "pointer",
  fontWeight: 600,
};

const resultBox: React.CSSProperties = {
  marginTop: 16,
  padding: 16,
  borderRadius: 14,
  background: "#f9fafc",
  border: "1px solid #eee",
};

const footerNote: React.CSSProperties = {
  marginTop: 10,
  fontSize: 11,
  color: "#666",
  lineHeight: 1.4,
};
