import { useEffect, useState } from "react";
import { Form, Button, Typography, Card } from "antd";
import uiUtils from "@ord-core/utils/ui.utils";
import { RiskAssessmentQuestionApiResourceService } from "@api/my-shop/RiskAssessmentQuestionApiResourceService";
import { useTranslation } from "react-i18next";
import { RiskAssessmentsApiResourceService } from "@api/my-shop/RiskAssessmentsApiResourceService";
import { RiskAssessmentDetail } from "@pages/RiskAssessment/Answer/RiskAssessmentDetail";
import { RiskAssessmentDetailDto } from "@api/my-shop/index.defs";

const { Title, Text } = Typography;

const RiskAssessmentForm = () => {
  const [result, setResult] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const { t } = useTranslation("landing-page");
  const { t: tEnum } = useTranslation("enum");

  const hasAnswer = (x: any) =>
    x?.answerCode != null ||
    (x?.answerValue !== null &&
      x?.answerValue !== undefined &&
      String(x?.answerValue).trim() !== "");

  const onFinish = async () => {
    try {
      setLoading(true);
      setResult(undefined);

      const answers = (form.getFieldValue("answers") || []) as any[];
      if (!answers.length || answers.some((a) => !hasAnswer(a))) {
        uiUtils.showError(t("assessPleaseComplete"));
        setLoading(false);
        return;
      }

      const createRes = await RiskAssessmentsApiResourceService.create({
        body: { answers },
      });

      if (createRes.isSuccessful && createRes.data?.id) {
        const detail: RiskAssessmentDetailDto =
          await RiskAssessmentsApiResourceService.getById({
            id: createRes.data.id,
          });
        if (detail?.riskLevel) {
          setResult("ComboEnum.RiskLevelEnum." + detail.riskLevel);
        }
      } else {
        uiUtils.showError(createRes.errorTranslate);
      }
    } catch {
      uiUtils.showError(t("errorDefaultMessage"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await RiskAssessmentQuestionApiResourceService.getQuestion();
        if (res.isSuccessful) {
          const lstQuestion = res.data || [];
          const lstAnswers = lstQuestion.map((x: any) => ({
            ...x,
            questionCode: x.questionCode,
            answerCode: null,
            answerValue: null,
            point: null,
          }));
          form.setFieldsValue({ answers: lstAnswers });
        } else {
          uiUtils.showError(res.errorTranslate);
        }
      } catch {
        uiUtils.showError(t("errorDefaultMessage"));
      }
    };
    fetch();
  }, []);

  return (
    <Card style={{ maxWidth: 855, margin: "auto", marginTop: 20 }}>
      <Form
        onFinish={onFinish}
        layout="vertical"
        form={form}
        onValuesChange={() => setResult(undefined)}
      >
        <Title level={3} style={{ textAlign: "center" }}>
          {t("assessTool")}
        </Title>

        <Form.List name="answers">
          {(fields) => (
            <>
              {fields.map(({ key, name, ...restField }, index) => (
                <RiskAssessmentDetail
                  key={key}
                  name={name}
                  restField={restField}
                  index={index}
                  form={form}
                  field={"answers"}
                />
              ))}
            </>
          )}
        </Form.List>

        <Form.Item>
          <Button type="primary" htmlType="submit" block loading={loading}>
            {t("assessResult")}
          </Button>
        </Form.Item>
      </Form>

      {result && (
        <Text strong>
          {tEnum(result)}: <span>{t("assessNote")}</span>
        </Text>
      )}
    </Card>
  );
};

export default RiskAssessmentForm;
