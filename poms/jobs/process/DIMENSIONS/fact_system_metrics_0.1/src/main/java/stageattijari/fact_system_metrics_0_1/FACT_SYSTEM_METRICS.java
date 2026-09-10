// ============================================================================
//
// Copyright (c) 2006-2015, Talend SA
//
// Ce code source a été automatiquement généré par_Talend Open Studio for Data Integration
// / Soumis à la Licence Apache, Version 2.0 (la "Licence") ;
// votre utilisation de ce fichier doit respecter les termes de la Licence.
// Vous pouvez obtenir une copie de la Licence sur
// http://www.apache.org/licenses/LICENSE-2.0
// 
// Sauf lorsqu'explicitement prévu par la loi en vigueur ou accepté par écrit, le logiciel
// distribué sous la Licence est distribué "TEL QUEL",
// SANS GARANTIE OU CONDITION D'AUCUNE SORTE, expresse ou implicite.
// Consultez la Licence pour connaître la terminologie spécifique régissant les autorisations et
// les limites prévues par la Licence.

package stageattijari.fact_system_metrics_0_1;

import routines.Numeric;
import routines.DataOperation;
import routines.TalendDataGenerator;
import routines.TalendStringUtil;
import routines.TalendString;
import routines.StringHandling;
import routines.Relational;
import routines.TalendDate;
import routines.Mathematical;
import routines.system.*;
import routines.system.api.*;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.math.BigDecimal;
import java.io.ByteArrayOutputStream;
import java.io.ByteArrayInputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.ObjectOutputStream;
import java.io.ObjectInputStream;
import java.io.IOException;
import java.util.Comparator;

@SuppressWarnings("unused")

/**
 * Job: FACT_SYSTEM_METRICS Purpose: <br>
 * Description: <br>
 * 
 * @author user@talend.com
 * @version 8.0.1.20211109_1610
 * @status
 */
public class FACT_SYSTEM_METRICS implements TalendJob {

	protected static void logIgnoredError(String message, Throwable cause) {
		System.err.println(message);
		if (cause != null) {
			cause.printStackTrace();
		}

	}

	public final Object obj = new Object();

	// for transmiting parameters purpose
	private Object valueObject = null;

	public Object getValueObject() {
		return this.valueObject;
	}

	public void setValueObject(Object valueObject) {
		this.valueObject = valueObject;
	}

	private final static String defaultCharset = java.nio.charset.Charset.defaultCharset().name();

	private final static String utf8Charset = "UTF-8";

	// contains type for every context property
	public class PropertiesWithType extends java.util.Properties {
		private static final long serialVersionUID = 1L;
		private java.util.Map<String, String> propertyTypes = new java.util.HashMap<>();

		public PropertiesWithType(java.util.Properties properties) {
			super(properties);
		}

		public PropertiesWithType() {
			super();
		}

		public void setContextType(String key, String type) {
			propertyTypes.put(key, type);
		}

		public String getContextType(String key) {
			return propertyTypes.get(key);
		}
	}

	// create and load default properties
	private java.util.Properties defaultProps = new java.util.Properties();

	// create application properties with default
	public class ContextProperties extends PropertiesWithType {

		private static final long serialVersionUID = 1L;

		public ContextProperties(java.util.Properties properties) {
			super(properties);
		}

		public ContextProperties() {
			super();
		}

		public void synchronizeContext() {

		}

		// if the stored or passed value is "<TALEND_NULL>" string, it mean null
		public String getStringValue(String key) {
			String origin_value = this.getProperty(key);
			if (NULL_VALUE_EXPRESSION_IN_COMMAND_STRING_FOR_CHILD_JOB_ONLY.equals(origin_value)) {
				return null;
			}
			return origin_value;
		}

	}

	protected ContextProperties context = new ContextProperties(); // will be instanciated by MS.

	public ContextProperties getContext() {
		return this.context;
	}

	private final String jobVersion = "0.1";
	private final String jobName = "FACT_SYSTEM_METRICS";
	private final String projectName = "STAGEATTIJARI";
	public Integer errorCode = null;
	private String currentComponent = "";

	private final java.util.Map<String, Object> globalMap = new java.util.HashMap<String, Object>();
	private final static java.util.Map<String, Object> junitGlobalMap = new java.util.HashMap<String, Object>();

	private final java.util.Map<String, Long> start_Hash = new java.util.HashMap<String, Long>();
	private final java.util.Map<String, Long> end_Hash = new java.util.HashMap<String, Long>();
	private final java.util.Map<String, Boolean> ok_Hash = new java.util.HashMap<String, Boolean>();
	public final java.util.List<String[]> globalBuffer = new java.util.ArrayList<String[]>();

	private RunStat runStat = new RunStat();

	// OSGi DataSource
	private final static String KEY_DB_DATASOURCES = "KEY_DB_DATASOURCES";

	private final static String KEY_DB_DATASOURCES_RAW = "KEY_DB_DATASOURCES_RAW";

	public void setDataSources(java.util.Map<String, javax.sql.DataSource> dataSources) {
		java.util.Map<String, routines.system.TalendDataSource> talendDataSources = new java.util.HashMap<String, routines.system.TalendDataSource>();
		for (java.util.Map.Entry<String, javax.sql.DataSource> dataSourceEntry : dataSources.entrySet()) {
			talendDataSources.put(dataSourceEntry.getKey(),
					new routines.system.TalendDataSource(dataSourceEntry.getValue()));
		}
		globalMap.put(KEY_DB_DATASOURCES, talendDataSources);
		globalMap.put(KEY_DB_DATASOURCES_RAW, new java.util.HashMap<String, javax.sql.DataSource>(dataSources));
	}

	public void setDataSourceReferences(List serviceReferences) throws Exception {

		java.util.Map<String, routines.system.TalendDataSource> talendDataSources = new java.util.HashMap<String, routines.system.TalendDataSource>();
		java.util.Map<String, javax.sql.DataSource> dataSources = new java.util.HashMap<String, javax.sql.DataSource>();

		for (java.util.Map.Entry<String, javax.sql.DataSource> entry : BundleUtils
				.getServices(serviceReferences, javax.sql.DataSource.class).entrySet()) {
			dataSources.put(entry.getKey(), entry.getValue());
			talendDataSources.put(entry.getKey(), new routines.system.TalendDataSource(entry.getValue()));
		}

		globalMap.put(KEY_DB_DATASOURCES, talendDataSources);
		globalMap.put(KEY_DB_DATASOURCES_RAW, new java.util.HashMap<String, javax.sql.DataSource>(dataSources));
	}

	private final java.io.ByteArrayOutputStream baos = new java.io.ByteArrayOutputStream();
	private final java.io.PrintStream errorMessagePS = new java.io.PrintStream(new java.io.BufferedOutputStream(baos));

	public String getExceptionStackTrace() {
		if ("failure".equals(this.getStatus())) {
			errorMessagePS.flush();
			return baos.toString();
		}
		return null;
	}

	private Exception exception;

	public Exception getException() {
		if ("failure".equals(this.getStatus())) {
			return this.exception;
		}
		return null;
	}

	private class TalendException extends Exception {

		private static final long serialVersionUID = 1L;

		private java.util.Map<String, Object> globalMap = null;
		private Exception e = null;
		private String currentComponent = null;
		private String virtualComponentName = null;

		public void setVirtualComponentName(String virtualComponentName) {
			this.virtualComponentName = virtualComponentName;
		}

		private TalendException(Exception e, String errorComponent, final java.util.Map<String, Object> globalMap) {
			this.currentComponent = errorComponent;
			this.globalMap = globalMap;
			this.e = e;
		}

		public Exception getException() {
			return this.e;
		}

		public String getCurrentComponent() {
			return this.currentComponent;
		}

		public String getExceptionCauseMessage(Exception e) {
			Throwable cause = e;
			String message = null;
			int i = 10;
			while (null != cause && 0 < i--) {
				message = cause.getMessage();
				if (null == message) {
					cause = cause.getCause();
				} else {
					break;
				}
			}
			if (null == message) {
				message = e.getClass().getName();
			}
			return message;
		}

		@Override
		public void printStackTrace() {
			if (!(e instanceof TalendException || e instanceof TDieException)) {
				if (virtualComponentName != null && currentComponent.indexOf(virtualComponentName + "_") == 0) {
					globalMap.put(virtualComponentName + "_ERROR_MESSAGE", getExceptionCauseMessage(e));
				}
				globalMap.put(currentComponent + "_ERROR_MESSAGE", getExceptionCauseMessage(e));
				System.err.println("Exception in component " + currentComponent + " (" + jobName + ")");
			}
			if (!(e instanceof TDieException)) {
				if (e instanceof TalendException) {
					e.printStackTrace();
				} else {
					e.printStackTrace();
					e.printStackTrace(errorMessagePS);
					FACT_SYSTEM_METRICS.this.exception = e;
				}
			}
			if (!(e instanceof TalendException)) {
				try {
					for (java.lang.reflect.Method m : this.getClass().getEnclosingClass().getMethods()) {
						if (m.getName().compareTo(currentComponent + "_error") == 0) {
							m.invoke(FACT_SYSTEM_METRICS.this, new Object[] { e, currentComponent, globalMap });
							break;
						}
					}

					if (!(e instanceof TDieException)) {
					}
				} catch (Exception e) {
					this.e.printStackTrace();
				}
			}
		}
	}

	public void tDBInput_1_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tMap_1_error(Exception exception, String errorComponent, final java.util.Map<String, Object> globalMap)
			throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tUnite_1_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBOutput_1_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_2_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_2_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_3_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_3_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_4_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_4_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_5_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tMap_2_error(Exception exception, String errorComponent, final java.util.Map<String, Object> globalMap)
			throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_6_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_6_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_7_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_7_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_8_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_9_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_9_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row2_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_2_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row3_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_3_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row4_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_4_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row6_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_6_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row7_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_7_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row5_0_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_1_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tAdvancedHash_row8_error(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		end_Hash.put(errorComponent, System.currentTimeMillis());

		status = "failure";

		tDBInput_9_onSubJobError(exception, errorComponent, globalMap);
	}

	public void tDBInput_1_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public void tDBInput_2_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public void tDBInput_3_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public void tDBInput_4_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public void tDBInput_6_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public void tDBInput_7_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public void tDBInput_9_onSubJobError(Exception exception, String errorComponent,
			final java.util.Map<String, Object> globalMap) throws TalendException {

		resumeUtil.addLog("SYSTEM_LOG", "NODE:" + errorComponent, "", Thread.currentThread().getId() + "", "FATAL", "",
				exception.getMessage(), ResumeUtil.getExceptionStackTrace(exception), "");

	}

	public static class row9Struct implements routines.system.IPersistableRow<row9Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];

		public int date_key;

		public int getDate_key() {
			return this.date_key;
		}

		public int time_key;

		public int getTime_key() {
			return this.time_key;
		}

		public int device_key;

		public int getDevice_key() {
			return this.device_key;
		}

		public Integer interface_key;

		public Integer getInterface_key() {
			return this.interface_key;
		}

		public Integer metric_key;

		public Integer getMetric_key() {
			return this.metric_key;
		}

		public Integer event_key;

		public Integer getEvent_key() {
			return this.event_key;
		}

		public Integer vpn_key;

		public Integer getVpn_key() {
			return this.vpn_key;
		}

		public Integer route_key;

		public Integer getRoute_key() {
			return this.route_key;
		}

		public Integer neighbor_key;

		public Integer getNeighbor_key() {
			return this.neighbor_key;
		}

		public Integer status_key;

		public Integer getStatus_key() {
			return this.status_key;
		}

		public BigDecimal value;

		public BigDecimal getValue() {
			return this.value;
		}

		public BigDecimal threshold;

		public BigDecimal getThreshold() {
			return this.threshold;
		}

		public BigDecimal baseline;

		public BigDecimal getBaseline() {
			return this.baseline;
		}

		public BigDecimal deviation;

		public BigDecimal getDeviation() {
			return this.deviation;
		}

		public Long rx_bytes;

		public Long getRx_bytes() {
			return this.rx_bytes;
		}

		public Long tx_bytes;

		public Long getTx_bytes() {
			return this.tx_bytes;
		}

		public Long rx_packets;

		public Long getRx_packets() {
			return this.rx_packets;
		}

		public Long tx_packets;

		public Long getTx_packets() {
			return this.tx_packets;
		}

		public Long rx_errors;

		public Long getRx_errors() {
			return this.rx_errors;
		}

		public Long tx_errors;

		public Long getTx_errors() {
			return this.tx_errors;
		}

		public Long rx_discards;

		public Long getRx_discards() {
			return this.rx_discards;
		}

		public Long tx_discards;

		public Long getTx_discards() {
			return this.tx_discards;
		}

		public BigDecimal uptime_seconds;

		public BigDecimal getUptime_seconds() {
			return this.uptime_seconds;
		}

		public BigDecimal cpu_percent;

		public BigDecimal getCpu_percent() {
			return this.cpu_percent;
		}

		public BigDecimal memory_percent;

		public BigDecimal getMemory_percent() {
			return this.memory_percent;
		}

		public BigDecimal disk_usage_percent;

		public BigDecimal getDisk_usage_percent() {
			return this.disk_usage_percent;
		}

		public Long ram_total;

		public Long getRam_total() {
			return this.ram_total;
		}

		public Long disk_capacity;

		public Long getDisk_capacity() {
			return this.disk_capacity;
		}

		public Integer active_sessions;

		public Integer getActive_sessions() {
			return this.active_sessions;
		}

		public BigDecimal session_setup_rate;

		public BigDecimal getSession_setup_rate() {
			return this.session_setup_rate;
		}

		public BigDecimal response_time_ms;

		public BigDecimal getResponse_time_ms() {
			return this.response_time_ms;
		}

		public BigDecimal packet_loss_percent;

		public BigDecimal getPacket_loss_percent() {
			return this.packet_loss_percent;
		}

		public BigDecimal metric_value;

		public BigDecimal getMetric_value() {
			return this.metric_value;
		}

		public Integer neighbor_priority;

		public Integer getNeighbor_priority() {
			return this.neighbor_priority;
		}

		public Integer route_metric;

		public Integer getRoute_metric() {
			return this.route_metric;
		}

		public Short admin_status_code;

		public Short getAdmin_status_code() {
			return this.admin_status_code;
		}

		public Short oper_status_code;

		public Short getOper_status_code() {
			return this.oper_status_code;
		}

		public Integer interface_type;

		public Integer getInterface_type() {
			return this.interface_type;
		}

		public Integer mtu;

		public Integer getMtu() {
			return this.mtu;
		}

		public Long speed_bps;

		public Long getSpeed_bps() {
			return this.speed_bps;
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.date_key = dis.readInt();

					this.time_key = dis.readInt();

					this.device_key = dis.readInt();

					this.interface_key = readInteger(dis);

					this.metric_key = readInteger(dis);

					this.event_key = readInteger(dis);

					this.vpn_key = readInteger(dis);

					this.route_key = readInteger(dis);

					this.neighbor_key = readInteger(dis);

					this.status_key = readInteger(dis);

					this.value = (BigDecimal) dis.readObject();

					this.threshold = (BigDecimal) dis.readObject();

					this.baseline = (BigDecimal) dis.readObject();

					this.deviation = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.rx_bytes = null;
					} else {
						this.rx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_bytes = null;
					} else {
						this.tx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_packets = null;
					} else {
						this.rx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_packets = null;
					} else {
						this.tx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_errors = null;
					} else {
						this.rx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_errors = null;
					} else {
						this.tx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_discards = null;
					} else {
						this.rx_discards = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_discards = null;
					} else {
						this.tx_discards = dis.readLong();
					}

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

					this.response_time_ms = (BigDecimal) dis.readObject();

					this.packet_loss_percent = (BigDecimal) dis.readObject();

					this.metric_value = (BigDecimal) dis.readObject();

					this.neighbor_priority = readInteger(dis);

					this.route_metric = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.admin_status_code = null;
					} else {
						this.admin_status_code = dis.readShort();
					}

					length = dis.readByte();
					if (length == -1) {
						this.oper_status_code = null;
					} else {
						this.oper_status_code = dis.readShort();
					}

					this.interface_type = readInteger(dis);

					this.mtu = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.speed_bps = null;
					} else {
						this.speed_bps = dis.readLong();
					}

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void readData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.date_key = dis.readInt();

					this.time_key = dis.readInt();

					this.device_key = dis.readInt();

					this.interface_key = readInteger(dis);

					this.metric_key = readInteger(dis);

					this.event_key = readInteger(dis);

					this.vpn_key = readInteger(dis);

					this.route_key = readInteger(dis);

					this.neighbor_key = readInteger(dis);

					this.status_key = readInteger(dis);

					this.value = (BigDecimal) dis.readObject();

					this.threshold = (BigDecimal) dis.readObject();

					this.baseline = (BigDecimal) dis.readObject();

					this.deviation = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.rx_bytes = null;
					} else {
						this.rx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_bytes = null;
					} else {
						this.tx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_packets = null;
					} else {
						this.rx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_packets = null;
					} else {
						this.tx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_errors = null;
					} else {
						this.rx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_errors = null;
					} else {
						this.tx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_discards = null;
					} else {
						this.rx_discards = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_discards = null;
					} else {
						this.tx_discards = dis.readLong();
					}

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

					this.response_time_ms = (BigDecimal) dis.readObject();

					this.packet_loss_percent = (BigDecimal) dis.readObject();

					this.metric_value = (BigDecimal) dis.readObject();

					this.neighbor_priority = readInteger(dis);

					this.route_metric = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.admin_status_code = null;
					} else {
						this.admin_status_code = dis.readShort();
					}

					length = dis.readByte();
					if (length == -1) {
						this.oper_status_code = null;
					} else {
						this.oper_status_code = dis.readShort();
					}

					this.interface_type = readInteger(dis);

					this.mtu = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.speed_bps = null;
					} else {
						this.speed_bps = dis.readLong();
					}

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void writeData(ObjectOutputStream dos) {
			try {

				// int

				dos.writeInt(this.date_key);

				// int

				dos.writeInt(this.time_key);

				// int

				dos.writeInt(this.device_key);

				// Integer

				writeInteger(this.interface_key, dos);

				// Integer

				writeInteger(this.metric_key, dos);

				// Integer

				writeInteger(this.event_key, dos);

				// Integer

				writeInteger(this.vpn_key, dos);

				// Integer

				writeInteger(this.route_key, dos);

				// Integer

				writeInteger(this.neighbor_key, dos);

				// Integer

				writeInteger(this.status_key, dos);

				// BigDecimal

				dos.writeObject(this.value);

				// BigDecimal

				dos.writeObject(this.threshold);

				// BigDecimal

				dos.writeObject(this.baseline);

				// BigDecimal

				dos.writeObject(this.deviation);

				// Long

				if (this.rx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_bytes);
				}

				// Long

				if (this.tx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_bytes);
				}

				// Long

				if (this.rx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_packets);
				}

				// Long

				if (this.tx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_packets);
				}

				// Long

				if (this.rx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_errors);
				}

				// Long

				if (this.tx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_errors);
				}

				// Long

				if (this.rx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_discards);
				}

				// Long

				if (this.tx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_discards);
				}

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

				// BigDecimal

				dos.writeObject(this.response_time_ms);

				// BigDecimal

				dos.writeObject(this.packet_loss_percent);

				// BigDecimal

				dos.writeObject(this.metric_value);

				// Integer

				writeInteger(this.neighbor_priority, dos);

				// Integer

				writeInteger(this.route_metric, dos);

				// Short

				if (this.admin_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.admin_status_code);
				}

				// Short

				if (this.oper_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.oper_status_code);
				}

				// Integer

				writeInteger(this.interface_type, dos);

				// Integer

				writeInteger(this.mtu, dos);

				// Long

				if (this.speed_bps == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.speed_bps);
				}

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeData(org.jboss.marshalling.Marshaller dos) {
			try {

				// int

				dos.writeInt(this.date_key);

				// int

				dos.writeInt(this.time_key);

				// int

				dos.writeInt(this.device_key);

				// Integer

				writeInteger(this.interface_key, dos);

				// Integer

				writeInteger(this.metric_key, dos);

				// Integer

				writeInteger(this.event_key, dos);

				// Integer

				writeInteger(this.vpn_key, dos);

				// Integer

				writeInteger(this.route_key, dos);

				// Integer

				writeInteger(this.neighbor_key, dos);

				// Integer

				writeInteger(this.status_key, dos);

				// BigDecimal

				dos.writeObject(this.value);

				// BigDecimal

				dos.writeObject(this.threshold);

				// BigDecimal

				dos.writeObject(this.baseline);

				// BigDecimal

				dos.writeObject(this.deviation);

				// Long

				if (this.rx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_bytes);
				}

				// Long

				if (this.tx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_bytes);
				}

				// Long

				if (this.rx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_packets);
				}

				// Long

				if (this.tx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_packets);
				}

				// Long

				if (this.rx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_errors);
				}

				// Long

				if (this.tx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_errors);
				}

				// Long

				if (this.rx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_discards);
				}

				// Long

				if (this.tx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_discards);
				}

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

				// BigDecimal

				dos.writeObject(this.response_time_ms);

				// BigDecimal

				dos.writeObject(this.packet_loss_percent);

				// BigDecimal

				dos.writeObject(this.metric_value);

				// Integer

				writeInteger(this.neighbor_priority, dos);

				// Integer

				writeInteger(this.route_metric, dos);

				// Short

				if (this.admin_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.admin_status_code);
				}

				// Short

				if (this.oper_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.oper_status_code);
				}

				// Integer

				writeInteger(this.interface_type, dos);

				// Integer

				writeInteger(this.mtu, dos);

				// Long

				if (this.speed_bps == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.speed_bps);
				}

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("date_key=" + String.valueOf(date_key));
			sb.append(",time_key=" + String.valueOf(time_key));
			sb.append(",device_key=" + String.valueOf(device_key));
			sb.append(",interface_key=" + String.valueOf(interface_key));
			sb.append(",metric_key=" + String.valueOf(metric_key));
			sb.append(",event_key=" + String.valueOf(event_key));
			sb.append(",vpn_key=" + String.valueOf(vpn_key));
			sb.append(",route_key=" + String.valueOf(route_key));
			sb.append(",neighbor_key=" + String.valueOf(neighbor_key));
			sb.append(",status_key=" + String.valueOf(status_key));
			sb.append(",value=" + String.valueOf(value));
			sb.append(",threshold=" + String.valueOf(threshold));
			sb.append(",baseline=" + String.valueOf(baseline));
			sb.append(",deviation=" + String.valueOf(deviation));
			sb.append(",rx_bytes=" + String.valueOf(rx_bytes));
			sb.append(",tx_bytes=" + String.valueOf(tx_bytes));
			sb.append(",rx_packets=" + String.valueOf(rx_packets));
			sb.append(",tx_packets=" + String.valueOf(tx_packets));
			sb.append(",rx_errors=" + String.valueOf(rx_errors));
			sb.append(",tx_errors=" + String.valueOf(tx_errors));
			sb.append(",rx_discards=" + String.valueOf(rx_discards));
			sb.append(",tx_discards=" + String.valueOf(tx_discards));
			sb.append(",uptime_seconds=" + String.valueOf(uptime_seconds));
			sb.append(",cpu_percent=" + String.valueOf(cpu_percent));
			sb.append(",memory_percent=" + String.valueOf(memory_percent));
			sb.append(",disk_usage_percent=" + String.valueOf(disk_usage_percent));
			sb.append(",ram_total=" + String.valueOf(ram_total));
			sb.append(",disk_capacity=" + String.valueOf(disk_capacity));
			sb.append(",active_sessions=" + String.valueOf(active_sessions));
			sb.append(",session_setup_rate=" + String.valueOf(session_setup_rate));
			sb.append(",response_time_ms=" + String.valueOf(response_time_ms));
			sb.append(",packet_loss_percent=" + String.valueOf(packet_loss_percent));
			sb.append(",metric_value=" + String.valueOf(metric_value));
			sb.append(",neighbor_priority=" + String.valueOf(neighbor_priority));
			sb.append(",route_metric=" + String.valueOf(route_metric));
			sb.append(",admin_status_code=" + String.valueOf(admin_status_code));
			sb.append(",oper_status_code=" + String.valueOf(oper_status_code));
			sb.append(",interface_type=" + String.valueOf(interface_type));
			sb.append(",mtu=" + String.valueOf(mtu));
			sb.append(",speed_bps=" + String.valueOf(speed_bps));
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row9Struct other) {

			int returnValue = -1;

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public static class fact_systemStruct implements routines.system.IPersistableRow<fact_systemStruct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];

		public int date_key;

		public int getDate_key() {
			return this.date_key;
		}

		public int time_key;

		public int getTime_key() {
			return this.time_key;
		}

		public int device_key;

		public int getDevice_key() {
			return this.device_key;
		}

		public Integer interface_key;

		public Integer getInterface_key() {
			return this.interface_key;
		}

		public Integer metric_key;

		public Integer getMetric_key() {
			return this.metric_key;
		}

		public Integer event_key;

		public Integer getEvent_key() {
			return this.event_key;
		}

		public Integer vpn_key;

		public Integer getVpn_key() {
			return this.vpn_key;
		}

		public Integer route_key;

		public Integer getRoute_key() {
			return this.route_key;
		}

		public Integer neighbor_key;

		public Integer getNeighbor_key() {
			return this.neighbor_key;
		}

		public Integer status_key;

		public Integer getStatus_key() {
			return this.status_key;
		}

		public BigDecimal value;

		public BigDecimal getValue() {
			return this.value;
		}

		public BigDecimal threshold;

		public BigDecimal getThreshold() {
			return this.threshold;
		}

		public BigDecimal baseline;

		public BigDecimal getBaseline() {
			return this.baseline;
		}

		public BigDecimal deviation;

		public BigDecimal getDeviation() {
			return this.deviation;
		}

		public Long rx_bytes;

		public Long getRx_bytes() {
			return this.rx_bytes;
		}

		public Long tx_bytes;

		public Long getTx_bytes() {
			return this.tx_bytes;
		}

		public Long rx_packets;

		public Long getRx_packets() {
			return this.rx_packets;
		}

		public Long tx_packets;

		public Long getTx_packets() {
			return this.tx_packets;
		}

		public Long rx_errors;

		public Long getRx_errors() {
			return this.rx_errors;
		}

		public Long tx_errors;

		public Long getTx_errors() {
			return this.tx_errors;
		}

		public Long rx_discards;

		public Long getRx_discards() {
			return this.rx_discards;
		}

		public Long tx_discards;

		public Long getTx_discards() {
			return this.tx_discards;
		}

		public BigDecimal uptime_seconds;

		public BigDecimal getUptime_seconds() {
			return this.uptime_seconds;
		}

		public BigDecimal cpu_percent;

		public BigDecimal getCpu_percent() {
			return this.cpu_percent;
		}

		public BigDecimal memory_percent;

		public BigDecimal getMemory_percent() {
			return this.memory_percent;
		}

		public BigDecimal disk_usage_percent;

		public BigDecimal getDisk_usage_percent() {
			return this.disk_usage_percent;
		}

		public Long ram_total;

		public Long getRam_total() {
			return this.ram_total;
		}

		public Long disk_capacity;

		public Long getDisk_capacity() {
			return this.disk_capacity;
		}

		public Integer active_sessions;

		public Integer getActive_sessions() {
			return this.active_sessions;
		}

		public BigDecimal session_setup_rate;

		public BigDecimal getSession_setup_rate() {
			return this.session_setup_rate;
		}

		public BigDecimal response_time_ms;

		public BigDecimal getResponse_time_ms() {
			return this.response_time_ms;
		}

		public BigDecimal packet_loss_percent;

		public BigDecimal getPacket_loss_percent() {
			return this.packet_loss_percent;
		}

		public BigDecimal metric_value;

		public BigDecimal getMetric_value() {
			return this.metric_value;
		}

		public Integer neighbor_priority;

		public Integer getNeighbor_priority() {
			return this.neighbor_priority;
		}

		public Integer route_metric;

		public Integer getRoute_metric() {
			return this.route_metric;
		}

		public Short admin_status_code;

		public Short getAdmin_status_code() {
			return this.admin_status_code;
		}

		public Short oper_status_code;

		public Short getOper_status_code() {
			return this.oper_status_code;
		}

		public Integer interface_type;

		public Integer getInterface_type() {
			return this.interface_type;
		}

		public Integer mtu;

		public Integer getMtu() {
			return this.mtu;
		}

		public Long speed_bps;

		public Long getSpeed_bps() {
			return this.speed_bps;
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.date_key = dis.readInt();

					this.time_key = dis.readInt();

					this.device_key = dis.readInt();

					this.interface_key = readInteger(dis);

					this.metric_key = readInteger(dis);

					this.event_key = readInteger(dis);

					this.vpn_key = readInteger(dis);

					this.route_key = readInteger(dis);

					this.neighbor_key = readInteger(dis);

					this.status_key = readInteger(dis);

					this.value = (BigDecimal) dis.readObject();

					this.threshold = (BigDecimal) dis.readObject();

					this.baseline = (BigDecimal) dis.readObject();

					this.deviation = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.rx_bytes = null;
					} else {
						this.rx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_bytes = null;
					} else {
						this.tx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_packets = null;
					} else {
						this.rx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_packets = null;
					} else {
						this.tx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_errors = null;
					} else {
						this.rx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_errors = null;
					} else {
						this.tx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_discards = null;
					} else {
						this.rx_discards = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_discards = null;
					} else {
						this.tx_discards = dis.readLong();
					}

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

					this.response_time_ms = (BigDecimal) dis.readObject();

					this.packet_loss_percent = (BigDecimal) dis.readObject();

					this.metric_value = (BigDecimal) dis.readObject();

					this.neighbor_priority = readInteger(dis);

					this.route_metric = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.admin_status_code = null;
					} else {
						this.admin_status_code = dis.readShort();
					}

					length = dis.readByte();
					if (length == -1) {
						this.oper_status_code = null;
					} else {
						this.oper_status_code = dis.readShort();
					}

					this.interface_type = readInteger(dis);

					this.mtu = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.speed_bps = null;
					} else {
						this.speed_bps = dis.readLong();
					}

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void readData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.date_key = dis.readInt();

					this.time_key = dis.readInt();

					this.device_key = dis.readInt();

					this.interface_key = readInteger(dis);

					this.metric_key = readInteger(dis);

					this.event_key = readInteger(dis);

					this.vpn_key = readInteger(dis);

					this.route_key = readInteger(dis);

					this.neighbor_key = readInteger(dis);

					this.status_key = readInteger(dis);

					this.value = (BigDecimal) dis.readObject();

					this.threshold = (BigDecimal) dis.readObject();

					this.baseline = (BigDecimal) dis.readObject();

					this.deviation = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.rx_bytes = null;
					} else {
						this.rx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_bytes = null;
					} else {
						this.tx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_packets = null;
					} else {
						this.rx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_packets = null;
					} else {
						this.tx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_errors = null;
					} else {
						this.rx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_errors = null;
					} else {
						this.tx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_discards = null;
					} else {
						this.rx_discards = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_discards = null;
					} else {
						this.tx_discards = dis.readLong();
					}

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

					this.response_time_ms = (BigDecimal) dis.readObject();

					this.packet_loss_percent = (BigDecimal) dis.readObject();

					this.metric_value = (BigDecimal) dis.readObject();

					this.neighbor_priority = readInteger(dis);

					this.route_metric = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.admin_status_code = null;
					} else {
						this.admin_status_code = dis.readShort();
					}

					length = dis.readByte();
					if (length == -1) {
						this.oper_status_code = null;
					} else {
						this.oper_status_code = dis.readShort();
					}

					this.interface_type = readInteger(dis);

					this.mtu = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.speed_bps = null;
					} else {
						this.speed_bps = dis.readLong();
					}

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void writeData(ObjectOutputStream dos) {
			try {

				// int

				dos.writeInt(this.date_key);

				// int

				dos.writeInt(this.time_key);

				// int

				dos.writeInt(this.device_key);

				// Integer

				writeInteger(this.interface_key, dos);

				// Integer

				writeInteger(this.metric_key, dos);

				// Integer

				writeInteger(this.event_key, dos);

				// Integer

				writeInteger(this.vpn_key, dos);

				// Integer

				writeInteger(this.route_key, dos);

				// Integer

				writeInteger(this.neighbor_key, dos);

				// Integer

				writeInteger(this.status_key, dos);

				// BigDecimal

				dos.writeObject(this.value);

				// BigDecimal

				dos.writeObject(this.threshold);

				// BigDecimal

				dos.writeObject(this.baseline);

				// BigDecimal

				dos.writeObject(this.deviation);

				// Long

				if (this.rx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_bytes);
				}

				// Long

				if (this.tx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_bytes);
				}

				// Long

				if (this.rx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_packets);
				}

				// Long

				if (this.tx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_packets);
				}

				// Long

				if (this.rx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_errors);
				}

				// Long

				if (this.tx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_errors);
				}

				// Long

				if (this.rx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_discards);
				}

				// Long

				if (this.tx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_discards);
				}

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

				// BigDecimal

				dos.writeObject(this.response_time_ms);

				// BigDecimal

				dos.writeObject(this.packet_loss_percent);

				// BigDecimal

				dos.writeObject(this.metric_value);

				// Integer

				writeInteger(this.neighbor_priority, dos);

				// Integer

				writeInteger(this.route_metric, dos);

				// Short

				if (this.admin_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.admin_status_code);
				}

				// Short

				if (this.oper_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.oper_status_code);
				}

				// Integer

				writeInteger(this.interface_type, dos);

				// Integer

				writeInteger(this.mtu, dos);

				// Long

				if (this.speed_bps == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.speed_bps);
				}

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeData(org.jboss.marshalling.Marshaller dos) {
			try {

				// int

				dos.writeInt(this.date_key);

				// int

				dos.writeInt(this.time_key);

				// int

				dos.writeInt(this.device_key);

				// Integer

				writeInteger(this.interface_key, dos);

				// Integer

				writeInteger(this.metric_key, dos);

				// Integer

				writeInteger(this.event_key, dos);

				// Integer

				writeInteger(this.vpn_key, dos);

				// Integer

				writeInteger(this.route_key, dos);

				// Integer

				writeInteger(this.neighbor_key, dos);

				// Integer

				writeInteger(this.status_key, dos);

				// BigDecimal

				dos.writeObject(this.value);

				// BigDecimal

				dos.writeObject(this.threshold);

				// BigDecimal

				dos.writeObject(this.baseline);

				// BigDecimal

				dos.writeObject(this.deviation);

				// Long

				if (this.rx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_bytes);
				}

				// Long

				if (this.tx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_bytes);
				}

				// Long

				if (this.rx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_packets);
				}

				// Long

				if (this.tx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_packets);
				}

				// Long

				if (this.rx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_errors);
				}

				// Long

				if (this.tx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_errors);
				}

				// Long

				if (this.rx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_discards);
				}

				// Long

				if (this.tx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_discards);
				}

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

				// BigDecimal

				dos.writeObject(this.response_time_ms);

				// BigDecimal

				dos.writeObject(this.packet_loss_percent);

				// BigDecimal

				dos.writeObject(this.metric_value);

				// Integer

				writeInteger(this.neighbor_priority, dos);

				// Integer

				writeInteger(this.route_metric, dos);

				// Short

				if (this.admin_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.admin_status_code);
				}

				// Short

				if (this.oper_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.oper_status_code);
				}

				// Integer

				writeInteger(this.interface_type, dos);

				// Integer

				writeInteger(this.mtu, dos);

				// Long

				if (this.speed_bps == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.speed_bps);
				}

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("date_key=" + String.valueOf(date_key));
			sb.append(",time_key=" + String.valueOf(time_key));
			sb.append(",device_key=" + String.valueOf(device_key));
			sb.append(",interface_key=" + String.valueOf(interface_key));
			sb.append(",metric_key=" + String.valueOf(metric_key));
			sb.append(",event_key=" + String.valueOf(event_key));
			sb.append(",vpn_key=" + String.valueOf(vpn_key));
			sb.append(",route_key=" + String.valueOf(route_key));
			sb.append(",neighbor_key=" + String.valueOf(neighbor_key));
			sb.append(",status_key=" + String.valueOf(status_key));
			sb.append(",value=" + String.valueOf(value));
			sb.append(",threshold=" + String.valueOf(threshold));
			sb.append(",baseline=" + String.valueOf(baseline));
			sb.append(",deviation=" + String.valueOf(deviation));
			sb.append(",rx_bytes=" + String.valueOf(rx_bytes));
			sb.append(",tx_bytes=" + String.valueOf(tx_bytes));
			sb.append(",rx_packets=" + String.valueOf(rx_packets));
			sb.append(",tx_packets=" + String.valueOf(tx_packets));
			sb.append(",rx_errors=" + String.valueOf(rx_errors));
			sb.append(",tx_errors=" + String.valueOf(tx_errors));
			sb.append(",rx_discards=" + String.valueOf(rx_discards));
			sb.append(",tx_discards=" + String.valueOf(tx_discards));
			sb.append(",uptime_seconds=" + String.valueOf(uptime_seconds));
			sb.append(",cpu_percent=" + String.valueOf(cpu_percent));
			sb.append(",memory_percent=" + String.valueOf(memory_percent));
			sb.append(",disk_usage_percent=" + String.valueOf(disk_usage_percent));
			sb.append(",ram_total=" + String.valueOf(ram_total));
			sb.append(",disk_capacity=" + String.valueOf(disk_capacity));
			sb.append(",active_sessions=" + String.valueOf(active_sessions));
			sb.append(",session_setup_rate=" + String.valueOf(session_setup_rate));
			sb.append(",response_time_ms=" + String.valueOf(response_time_ms));
			sb.append(",packet_loss_percent=" + String.valueOf(packet_loss_percent));
			sb.append(",metric_value=" + String.valueOf(metric_value));
			sb.append(",neighbor_priority=" + String.valueOf(neighbor_priority));
			sb.append(",route_metric=" + String.valueOf(route_metric));
			sb.append(",admin_status_code=" + String.valueOf(admin_status_code));
			sb.append(",oper_status_code=" + String.valueOf(oper_status_code));
			sb.append(",interface_type=" + String.valueOf(interface_type));
			sb.append(",mtu=" + String.valueOf(mtu));
			sb.append(",speed_bps=" + String.valueOf(speed_bps));
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(fact_systemStruct other) {

			int returnValue = -1;

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public static class row1Struct implements routines.system.IPersistableRow<row1Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];

		public java.util.Date timestamp;

		public java.util.Date getTimestamp() {
			return this.timestamp;
		}

		public String device;

		public String getDevice() {
			return this.device;
		}

		public String ip_address;

		public String getIp_address() {
			return this.ip_address;
		}

		public BigDecimal uptime_seconds;

		public BigDecimal getUptime_seconds() {
			return this.uptime_seconds;
		}

		public BigDecimal cpu_percent;

		public BigDecimal getCpu_percent() {
			return this.cpu_percent;
		}

		public BigDecimal memory_percent;

		public BigDecimal getMemory_percent() {
			return this.memory_percent;
		}

		public Long ram_total;

		public Long getRam_total() {
			return this.ram_total;
		}

		public BigDecimal disk_usage_percent;

		public BigDecimal getDisk_usage_percent() {
			return this.disk_usage_percent;
		}

		public Long disk_capacity;

		public Long getDisk_capacity() {
			return this.disk_capacity;
		}

		public Integer active_sessions;

		public Integer getActive_sessions() {
			return this.active_sessions;
		}

		public BigDecimal session_setup_rate;

		public BigDecimal getSession_setup_rate() {
			return this.session_setup_rate;
		}

		private java.util.Date readDate(ObjectInputStream dis) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(dis.readLong());
			}
			return dateReturn;
		}

		private java.util.Date readDate(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(unmarshaller.readLong());
			}
			return dateReturn;
		}

		private void writeDate(java.util.Date date1, ObjectOutputStream dos) throws IOException {
			if (date1 == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeLong(date1.getTime());
			}
		}

		private void writeDate(java.util.Date date1, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (date1 == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeLong(date1.getTime());
			}
		}

		private String readString(ObjectInputStream dis) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				dis.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private String readString(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				unmarshaller.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, ObjectOutputStream dos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private void writeString(String str, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.timestamp = readDate(dis);

					this.device = readString(dis);

					this.ip_address = readString(dis);

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void readData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.timestamp = readDate(dis);

					this.device = readString(dis);

					this.ip_address = readString(dis);

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void writeData(ObjectOutputStream dos) {
			try {

				// java.util.Date

				writeDate(this.timestamp, dos);

				// String

				writeString(this.device, dos);

				// String

				writeString(this.ip_address, dos);

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeData(org.jboss.marshalling.Marshaller dos) {
			try {

				// java.util.Date

				writeDate(this.timestamp, dos);

				// String

				writeString(this.device, dos);

				// String

				writeString(this.ip_address, dos);

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("timestamp=" + String.valueOf(timestamp));
			sb.append(",device=" + device);
			sb.append(",ip_address=" + ip_address);
			sb.append(",uptime_seconds=" + String.valueOf(uptime_seconds));
			sb.append(",cpu_percent=" + String.valueOf(cpu_percent));
			sb.append(",memory_percent=" + String.valueOf(memory_percent));
			sb.append(",ram_total=" + String.valueOf(ram_total));
			sb.append(",disk_usage_percent=" + String.valueOf(disk_usage_percent));
			sb.append(",disk_capacity=" + String.valueOf(disk_capacity));
			sb.append(",active_sessions=" + String.valueOf(active_sessions));
			sb.append(",session_setup_rate=" + String.valueOf(session_setup_rate));
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row1Struct other) {

			int returnValue = -1;

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public static class out1Struct implements routines.system.IPersistableRow<out1Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];

		public int date_key;

		public int getDate_key() {
			return this.date_key;
		}

		public int time_key;

		public int getTime_key() {
			return this.time_key;
		}

		public int device_key;

		public int getDevice_key() {
			return this.device_key;
		}

		public Integer interface_key;

		public Integer getInterface_key() {
			return this.interface_key;
		}

		public Integer metric_key;

		public Integer getMetric_key() {
			return this.metric_key;
		}

		public Integer event_key;

		public Integer getEvent_key() {
			return this.event_key;
		}

		public Integer vpn_key;

		public Integer getVpn_key() {
			return this.vpn_key;
		}

		public Integer route_key;

		public Integer getRoute_key() {
			return this.route_key;
		}

		public Integer neighbor_key;

		public Integer getNeighbor_key() {
			return this.neighbor_key;
		}

		public Integer status_key;

		public Integer getStatus_key() {
			return this.status_key;
		}

		public BigDecimal value;

		public BigDecimal getValue() {
			return this.value;
		}

		public BigDecimal threshold;

		public BigDecimal getThreshold() {
			return this.threshold;
		}

		public BigDecimal baseline;

		public BigDecimal getBaseline() {
			return this.baseline;
		}

		public BigDecimal deviation;

		public BigDecimal getDeviation() {
			return this.deviation;
		}

		public Long rx_bytes;

		public Long getRx_bytes() {
			return this.rx_bytes;
		}

		public Long tx_bytes;

		public Long getTx_bytes() {
			return this.tx_bytes;
		}

		public Long rx_packets;

		public Long getRx_packets() {
			return this.rx_packets;
		}

		public Long tx_packets;

		public Long getTx_packets() {
			return this.tx_packets;
		}

		public Long rx_errors;

		public Long getRx_errors() {
			return this.rx_errors;
		}

		public Long tx_errors;

		public Long getTx_errors() {
			return this.tx_errors;
		}

		public Long rx_discards;

		public Long getRx_discards() {
			return this.rx_discards;
		}

		public Long tx_discards;

		public Long getTx_discards() {
			return this.tx_discards;
		}

		public BigDecimal uptime_seconds;

		public BigDecimal getUptime_seconds() {
			return this.uptime_seconds;
		}

		public BigDecimal cpu_percent;

		public BigDecimal getCpu_percent() {
			return this.cpu_percent;
		}

		public BigDecimal memory_percent;

		public BigDecimal getMemory_percent() {
			return this.memory_percent;
		}

		public BigDecimal disk_usage_percent;

		public BigDecimal getDisk_usage_percent() {
			return this.disk_usage_percent;
		}

		public Long ram_total;

		public Long getRam_total() {
			return this.ram_total;
		}

		public Long disk_capacity;

		public Long getDisk_capacity() {
			return this.disk_capacity;
		}

		public Integer active_sessions;

		public Integer getActive_sessions() {
			return this.active_sessions;
		}

		public BigDecimal session_setup_rate;

		public BigDecimal getSession_setup_rate() {
			return this.session_setup_rate;
		}

		public BigDecimal response_time_ms;

		public BigDecimal getResponse_time_ms() {
			return this.response_time_ms;
		}

		public BigDecimal packet_loss_percent;

		public BigDecimal getPacket_loss_percent() {
			return this.packet_loss_percent;
		}

		public BigDecimal metric_value;

		public BigDecimal getMetric_value() {
			return this.metric_value;
		}

		public Integer neighbor_priority;

		public Integer getNeighbor_priority() {
			return this.neighbor_priority;
		}

		public Integer route_metric;

		public Integer getRoute_metric() {
			return this.route_metric;
		}

		public Short admin_status_code;

		public Short getAdmin_status_code() {
			return this.admin_status_code;
		}

		public Short oper_status_code;

		public Short getOper_status_code() {
			return this.oper_status_code;
		}

		public Integer interface_type;

		public Integer getInterface_type() {
			return this.interface_type;
		}

		public Integer mtu;

		public Integer getMtu() {
			return this.mtu;
		}

		public Long speed_bps;

		public Long getSpeed_bps() {
			return this.speed_bps;
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.date_key = dis.readInt();

					this.time_key = dis.readInt();

					this.device_key = dis.readInt();

					this.interface_key = readInteger(dis);

					this.metric_key = readInteger(dis);

					this.event_key = readInteger(dis);

					this.vpn_key = readInteger(dis);

					this.route_key = readInteger(dis);

					this.neighbor_key = readInteger(dis);

					this.status_key = readInteger(dis);

					this.value = (BigDecimal) dis.readObject();

					this.threshold = (BigDecimal) dis.readObject();

					this.baseline = (BigDecimal) dis.readObject();

					this.deviation = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.rx_bytes = null;
					} else {
						this.rx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_bytes = null;
					} else {
						this.tx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_packets = null;
					} else {
						this.rx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_packets = null;
					} else {
						this.tx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_errors = null;
					} else {
						this.rx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_errors = null;
					} else {
						this.tx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_discards = null;
					} else {
						this.rx_discards = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_discards = null;
					} else {
						this.tx_discards = dis.readLong();
					}

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

					this.response_time_ms = (BigDecimal) dis.readObject();

					this.packet_loss_percent = (BigDecimal) dis.readObject();

					this.metric_value = (BigDecimal) dis.readObject();

					this.neighbor_priority = readInteger(dis);

					this.route_metric = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.admin_status_code = null;
					} else {
						this.admin_status_code = dis.readShort();
					}

					length = dis.readByte();
					if (length == -1) {
						this.oper_status_code = null;
					} else {
						this.oper_status_code = dis.readShort();
					}

					this.interface_type = readInteger(dis);

					this.mtu = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.speed_bps = null;
					} else {
						this.speed_bps = dis.readLong();
					}

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void readData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.date_key = dis.readInt();

					this.time_key = dis.readInt();

					this.device_key = dis.readInt();

					this.interface_key = readInteger(dis);

					this.metric_key = readInteger(dis);

					this.event_key = readInteger(dis);

					this.vpn_key = readInteger(dis);

					this.route_key = readInteger(dis);

					this.neighbor_key = readInteger(dis);

					this.status_key = readInteger(dis);

					this.value = (BigDecimal) dis.readObject();

					this.threshold = (BigDecimal) dis.readObject();

					this.baseline = (BigDecimal) dis.readObject();

					this.deviation = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.rx_bytes = null;
					} else {
						this.rx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_bytes = null;
					} else {
						this.tx_bytes = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_packets = null;
					} else {
						this.rx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_packets = null;
					} else {
						this.tx_packets = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_errors = null;
					} else {
						this.rx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_errors = null;
					} else {
						this.tx_errors = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.rx_discards = null;
					} else {
						this.rx_discards = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.tx_discards = null;
					} else {
						this.tx_discards = dis.readLong();
					}

					this.uptime_seconds = (BigDecimal) dis.readObject();

					this.cpu_percent = (BigDecimal) dis.readObject();

					this.memory_percent = (BigDecimal) dis.readObject();

					this.disk_usage_percent = (BigDecimal) dis.readObject();

					length = dis.readByte();
					if (length == -1) {
						this.ram_total = null;
					} else {
						this.ram_total = dis.readLong();
					}

					length = dis.readByte();
					if (length == -1) {
						this.disk_capacity = null;
					} else {
						this.disk_capacity = dis.readLong();
					}

					this.active_sessions = readInteger(dis);

					this.session_setup_rate = (BigDecimal) dis.readObject();

					this.response_time_ms = (BigDecimal) dis.readObject();

					this.packet_loss_percent = (BigDecimal) dis.readObject();

					this.metric_value = (BigDecimal) dis.readObject();

					this.neighbor_priority = readInteger(dis);

					this.route_metric = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.admin_status_code = null;
					} else {
						this.admin_status_code = dis.readShort();
					}

					length = dis.readByte();
					if (length == -1) {
						this.oper_status_code = null;
					} else {
						this.oper_status_code = dis.readShort();
					}

					this.interface_type = readInteger(dis);

					this.mtu = readInteger(dis);

					length = dis.readByte();
					if (length == -1) {
						this.speed_bps = null;
					} else {
						this.speed_bps = dis.readLong();
					}

				} catch (IOException e) {
					throw new RuntimeException(e);

				} catch (ClassNotFoundException eCNFE) {
					throw new RuntimeException(eCNFE);

				}

			}

		}

		public void writeData(ObjectOutputStream dos) {
			try {

				// int

				dos.writeInt(this.date_key);

				// int

				dos.writeInt(this.time_key);

				// int

				dos.writeInt(this.device_key);

				// Integer

				writeInteger(this.interface_key, dos);

				// Integer

				writeInteger(this.metric_key, dos);

				// Integer

				writeInteger(this.event_key, dos);

				// Integer

				writeInteger(this.vpn_key, dos);

				// Integer

				writeInteger(this.route_key, dos);

				// Integer

				writeInteger(this.neighbor_key, dos);

				// Integer

				writeInteger(this.status_key, dos);

				// BigDecimal

				dos.writeObject(this.value);

				// BigDecimal

				dos.writeObject(this.threshold);

				// BigDecimal

				dos.writeObject(this.baseline);

				// BigDecimal

				dos.writeObject(this.deviation);

				// Long

				if (this.rx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_bytes);
				}

				// Long

				if (this.tx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_bytes);
				}

				// Long

				if (this.rx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_packets);
				}

				// Long

				if (this.tx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_packets);
				}

				// Long

				if (this.rx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_errors);
				}

				// Long

				if (this.tx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_errors);
				}

				// Long

				if (this.rx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_discards);
				}

				// Long

				if (this.tx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_discards);
				}

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

				// BigDecimal

				dos.writeObject(this.response_time_ms);

				// BigDecimal

				dos.writeObject(this.packet_loss_percent);

				// BigDecimal

				dos.writeObject(this.metric_value);

				// Integer

				writeInteger(this.neighbor_priority, dos);

				// Integer

				writeInteger(this.route_metric, dos);

				// Short

				if (this.admin_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.admin_status_code);
				}

				// Short

				if (this.oper_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.oper_status_code);
				}

				// Integer

				writeInteger(this.interface_type, dos);

				// Integer

				writeInteger(this.mtu, dos);

				// Long

				if (this.speed_bps == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.speed_bps);
				}

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeData(org.jboss.marshalling.Marshaller dos) {
			try {

				// int

				dos.writeInt(this.date_key);

				// int

				dos.writeInt(this.time_key);

				// int

				dos.writeInt(this.device_key);

				// Integer

				writeInteger(this.interface_key, dos);

				// Integer

				writeInteger(this.metric_key, dos);

				// Integer

				writeInteger(this.event_key, dos);

				// Integer

				writeInteger(this.vpn_key, dos);

				// Integer

				writeInteger(this.route_key, dos);

				// Integer

				writeInteger(this.neighbor_key, dos);

				// Integer

				writeInteger(this.status_key, dos);

				// BigDecimal

				dos.writeObject(this.value);

				// BigDecimal

				dos.writeObject(this.threshold);

				// BigDecimal

				dos.writeObject(this.baseline);

				// BigDecimal

				dos.writeObject(this.deviation);

				// Long

				if (this.rx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_bytes);
				}

				// Long

				if (this.tx_bytes == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_bytes);
				}

				// Long

				if (this.rx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_packets);
				}

				// Long

				if (this.tx_packets == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_packets);
				}

				// Long

				if (this.rx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_errors);
				}

				// Long

				if (this.tx_errors == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_errors);
				}

				// Long

				if (this.rx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.rx_discards);
				}

				// Long

				if (this.tx_discards == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.tx_discards);
				}

				// BigDecimal

				dos.writeObject(this.uptime_seconds);

				// BigDecimal

				dos.writeObject(this.cpu_percent);

				// BigDecimal

				dos.writeObject(this.memory_percent);

				// BigDecimal

				dos.writeObject(this.disk_usage_percent);

				// Long

				if (this.ram_total == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.ram_total);
				}

				// Long

				if (this.disk_capacity == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.disk_capacity);
				}

				// Integer

				writeInteger(this.active_sessions, dos);

				// BigDecimal

				dos.writeObject(this.session_setup_rate);

				// BigDecimal

				dos.writeObject(this.response_time_ms);

				// BigDecimal

				dos.writeObject(this.packet_loss_percent);

				// BigDecimal

				dos.writeObject(this.metric_value);

				// Integer

				writeInteger(this.neighbor_priority, dos);

				// Integer

				writeInteger(this.route_metric, dos);

				// Short

				if (this.admin_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.admin_status_code);
				}

				// Short

				if (this.oper_status_code == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeShort(this.oper_status_code);
				}

				// Integer

				writeInteger(this.interface_type, dos);

				// Integer

				writeInteger(this.mtu, dos);

				// Long

				if (this.speed_bps == null) {
					dos.writeByte(-1);
				} else {
					dos.writeByte(0);
					dos.writeLong(this.speed_bps);
				}

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("date_key=" + String.valueOf(date_key));
			sb.append(",time_key=" + String.valueOf(time_key));
			sb.append(",device_key=" + String.valueOf(device_key));
			sb.append(",interface_key=" + String.valueOf(interface_key));
			sb.append(",metric_key=" + String.valueOf(metric_key));
			sb.append(",event_key=" + String.valueOf(event_key));
			sb.append(",vpn_key=" + String.valueOf(vpn_key));
			sb.append(",route_key=" + String.valueOf(route_key));
			sb.append(",neighbor_key=" + String.valueOf(neighbor_key));
			sb.append(",status_key=" + String.valueOf(status_key));
			sb.append(",value=" + String.valueOf(value));
			sb.append(",threshold=" + String.valueOf(threshold));
			sb.append(",baseline=" + String.valueOf(baseline));
			sb.append(",deviation=" + String.valueOf(deviation));
			sb.append(",rx_bytes=" + String.valueOf(rx_bytes));
			sb.append(",tx_bytes=" + String.valueOf(tx_bytes));
			sb.append(",rx_packets=" + String.valueOf(rx_packets));
			sb.append(",tx_packets=" + String.valueOf(tx_packets));
			sb.append(",rx_errors=" + String.valueOf(rx_errors));
			sb.append(",tx_errors=" + String.valueOf(tx_errors));
			sb.append(",rx_discards=" + String.valueOf(rx_discards));
			sb.append(",tx_discards=" + String.valueOf(tx_discards));
			sb.append(",uptime_seconds=" + String.valueOf(uptime_seconds));
			sb.append(",cpu_percent=" + String.valueOf(cpu_percent));
			sb.append(",memory_percent=" + String.valueOf(memory_percent));
			sb.append(",disk_usage_percent=" + String.valueOf(disk_usage_percent));
			sb.append(",ram_total=" + String.valueOf(ram_total));
			sb.append(",disk_capacity=" + String.valueOf(disk_capacity));
			sb.append(",active_sessions=" + String.valueOf(active_sessions));
			sb.append(",session_setup_rate=" + String.valueOf(session_setup_rate));
			sb.append(",response_time_ms=" + String.valueOf(response_time_ms));
			sb.append(",packet_loss_percent=" + String.valueOf(packet_loss_percent));
			sb.append(",metric_value=" + String.valueOf(metric_value));
			sb.append(",neighbor_priority=" + String.valueOf(neighbor_priority));
			sb.append(",route_metric=" + String.valueOf(route_metric));
			sb.append(",admin_status_code=" + String.valueOf(admin_status_code));
			sb.append(",oper_status_code=" + String.valueOf(oper_status_code));
			sb.append(",interface_type=" + String.valueOf(interface_type));
			sb.append(",mtu=" + String.valueOf(mtu));
			sb.append(",speed_bps=" + String.valueOf(speed_bps));
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(out1Struct other) {

			int returnValue = -1;

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public static class row5Struct implements routines.system.IPersistableComparableLookupRow<row5Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public java.util.Date timestamp;

		public java.util.Date getTimestamp() {
			return this.timestamp;
		}

		public String device;

		public String getDevice() {
			return this.device;
		}

		public String ip_address;

		public String getIp_address() {
			return this.ip_address;
		}

		public Integer interface_index;

		public Integer getInterface_index() {
			return this.interface_index;
		}

		public String interface_name;

		public String getInterface_name() {
			return this.interface_name;
		}

		public Integer admin_status;

		public Integer getAdmin_status() {
			return this.admin_status;
		}

		public Integer oper_status;

		public Integer getOper_status() {
			return this.oper_status;
		}

		public String status;

		public String getStatus() {
			return this.status;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + ((this.interface_index == null) ? 0 : this.interface_index.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row5Struct other = (row5Struct) obj;

			if (this.interface_index == null) {
				if (other.interface_index != null)
					return false;

			} else if (!this.interface_index.equals(other.interface_index))

				return false;

			return true;
		}

		public void copyDataTo(row5Struct other) {

			other.timestamp = this.timestamp;
			other.device = this.device;
			other.ip_address = this.ip_address;
			other.interface_index = this.interface_index;
			other.interface_name = this.interface_name;
			other.admin_status = this.admin_status;
			other.oper_status = this.oper_status;
			other.status = this.status;

		}

		public void copyKeysDataTo(row5Struct other) {

			other.interface_index = this.interface_index;

		}

		private java.util.Date readDate(DataInputStream dis, ObjectInputStream ois) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(dis.readLong());
			}
			return dateReturn;
		}

		private java.util.Date readDate(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(unmarshaller.readLong());
			}
			return dateReturn;
		}

		private void writeDate(java.util.Date date1, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (date1 == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeLong(date1.getTime());
			}
		}

		private void writeDate(java.util.Date date1, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (date1 == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeLong(date1.getTime());
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		private Integer readInteger(DataInputStream dis, ObjectInputStream ois) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			Integer intReturn;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = unmarshaller.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.interface_index = readInteger(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.interface_index = readInteger(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// Integer

				writeInteger(this.interface_index, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// Integer

				writeInteger(this.interface_index, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.timestamp = readDate(dis, ois);

				this.device = readString(dis, ois);

				this.ip_address = readString(dis, ois);

				this.interface_name = readString(dis, ois);

				this.admin_status = readInteger(dis, ois);

				this.oper_status = readInteger(dis, ois);

				this.status = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.timestamp = readDate(dis, objectIn);

				this.device = readString(dis, objectIn);

				this.ip_address = readString(dis, objectIn);

				this.interface_name = readString(dis, objectIn);

				this.admin_status = readInteger(dis, objectIn);

				this.oper_status = readInteger(dis, objectIn);

				this.status = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				writeDate(this.timestamp, dos, oos);

				writeString(this.device, dos, oos);

				writeString(this.ip_address, dos, oos);

				writeString(this.interface_name, dos, oos);

				writeInteger(this.admin_status, dos, oos);

				writeInteger(this.oper_status, dos, oos);

				writeString(this.status, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				writeDate(this.timestamp, dos, objectOut);

				writeString(this.device, dos, objectOut);

				writeString(this.ip_address, dos, objectOut);

				writeString(this.interface_name, dos, objectOut);

				writeInteger(this.admin_status, dos, objectOut);

				writeInteger(this.oper_status, dos, objectOut);

				writeString(this.status, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("timestamp=" + String.valueOf(timestamp));
			sb.append(",device=" + device);
			sb.append(",ip_address=" + ip_address);
			sb.append(",interface_index=" + String.valueOf(interface_index));
			sb.append(",interface_name=" + interface_name);
			sb.append(",admin_status=" + String.valueOf(admin_status));
			sb.append(",oper_status=" + String.valueOf(oper_status));
			sb.append(",status=" + status);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row5Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.interface_index, other.interface_index);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public static class after_tDBInput_5Struct implements routines.system.IPersistableRow<after_tDBInput_5Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];

		public java.util.Date timestamp;

		public java.util.Date getTimestamp() {
			return this.timestamp;
		}

		public String device;

		public String getDevice() {
			return this.device;
		}

		public String ip_address;

		public String getIp_address() {
			return this.ip_address;
		}

		public Integer interface_index;

		public Integer getInterface_index() {
			return this.interface_index;
		}

		public String interface_name;

		public String getInterface_name() {
			return this.interface_name;
		}

		public Integer admin_status;

		public Integer getAdmin_status() {
			return this.admin_status;
		}

		public Integer oper_status;

		public Integer getOper_status() {
			return this.oper_status;
		}

		public String status;

		public String getStatus() {
			return this.status;
		}

		private java.util.Date readDate(ObjectInputStream dis) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(dis.readLong());
			}
			return dateReturn;
		}

		private java.util.Date readDate(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(unmarshaller.readLong());
			}
			return dateReturn;
		}

		private void writeDate(java.util.Date date1, ObjectOutputStream dos) throws IOException {
			if (date1 == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeLong(date1.getTime());
			}
		}

		private void writeDate(java.util.Date date1, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (date1 == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeLong(date1.getTime());
			}
		}

		private String readString(ObjectInputStream dis) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				dis.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private String readString(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				unmarshaller.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, ObjectOutputStream dos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private void writeString(String str, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.timestamp = readDate(dis);

					this.device = readString(dis);

					this.ip_address = readString(dis);

					this.interface_index = readInteger(dis);

					this.interface_name = readString(dis);

					this.admin_status = readInteger(dis);

					this.oper_status = readInteger(dis);

					this.status = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.timestamp = readDate(dis);

					this.device = readString(dis);

					this.ip_address = readString(dis);

					this.interface_index = readInteger(dis);

					this.interface_name = readString(dis);

					this.admin_status = readInteger(dis);

					this.oper_status = readInteger(dis);

					this.status = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeData(ObjectOutputStream dos) {
			try {

				// java.util.Date

				writeDate(this.timestamp, dos);

				// String

				writeString(this.device, dos);

				// String

				writeString(this.ip_address, dos);

				// Integer

				writeInteger(this.interface_index, dos);

				// String

				writeString(this.interface_name, dos);

				// Integer

				writeInteger(this.admin_status, dos);

				// Integer

				writeInteger(this.oper_status, dos);

				// String

				writeString(this.status, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeData(org.jboss.marshalling.Marshaller dos) {
			try {

				// java.util.Date

				writeDate(this.timestamp, dos);

				// String

				writeString(this.device, dos);

				// String

				writeString(this.ip_address, dos);

				// Integer

				writeInteger(this.interface_index, dos);

				// String

				writeString(this.interface_name, dos);

				// Integer

				writeInteger(this.admin_status, dos);

				// Integer

				writeInteger(this.oper_status, dos);

				// String

				writeString(this.status, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("timestamp=" + String.valueOf(timestamp));
			sb.append(",device=" + device);
			sb.append(",ip_address=" + ip_address);
			sb.append(",interface_index=" + String.valueOf(interface_index));
			sb.append(",interface_name=" + interface_name);
			sb.append(",admin_status=" + String.valueOf(admin_status));
			sb.append(",oper_status=" + String.valueOf(oper_status));
			sb.append(",status=" + status);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(after_tDBInput_5Struct other) {

			int returnValue = -1;

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_1Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_1_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				tDBInput_8Process(globalMap);

				row1Struct row1 = new row1Struct();
				fact_systemStruct fact_system = new fact_systemStruct();

				row5Struct row5 = new row5Struct();
				out1Struct out1 = new out1Struct();

				row9Struct row9 = new row9Struct();

				/**
				 * [tDBOutput_1 begin ] start
				 */

				ok_Hash.put("tDBOutput_1", false);
				start_Hash.put("tDBOutput_1", System.currentTimeMillis());

				currentComponent = "tDBOutput_1";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row9");
				}

				int tos_count_tDBOutput_1 = 0;

				int nb_line_tDBOutput_1 = 0;
				int nb_line_update_tDBOutput_1 = 0;
				int nb_line_inserted_tDBOutput_1 = 0;
				int nb_line_deleted_tDBOutput_1 = 0;
				int nb_line_rejected_tDBOutput_1 = 0;

				int deletedCount_tDBOutput_1 = 0;
				int updatedCount_tDBOutput_1 = 0;
				int insertedCount_tDBOutput_1 = 0;
				int rowsToCommitCount_tDBOutput_1 = 0;
				int rejectedCount_tDBOutput_1 = 0;
				String dbschema_tDBOutput_1 = null;
				String tableName_tDBOutput_1 = null;
				boolean whetherReject_tDBOutput_1 = false;

				java.util.Calendar calendar_tDBOutput_1 = java.util.Calendar.getInstance();
				long year1_tDBOutput_1 = TalendDate.parseDate("yyyy-MM-dd", "0001-01-01").getTime();
				long year2_tDBOutput_1 = TalendDate.parseDate("yyyy-MM-dd", "1753-01-01").getTime();
				long year10000_tDBOutput_1 = TalendDate.parseDate("yyyy-MM-dd HH:mm:ss", "9999-12-31 24:00:00")
						.getTime();
				long date_tDBOutput_1;

				java.util.Calendar calendar_datetimeoffset_tDBOutput_1 = java.util.Calendar
						.getInstance(java.util.TimeZone.getTimeZone("UTC"));

				java.sql.Connection conn_tDBOutput_1 = null;
				String dbUser_tDBOutput_1 = null;
				dbschema_tDBOutput_1 = "dbo";
				String driverClass_tDBOutput_1 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";

				java.lang.Class.forName(driverClass_tDBOutput_1);
				String port_tDBOutput_1 = "";
				String dbname_tDBOutput_1 = "SUPERVISION_RESEAU";
				String url_tDBOutput_1 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBOutput_1)) {
					url_tDBOutput_1 += ":" + "";
				}
				if (!"".equals(dbname_tDBOutput_1)) {
					url_tDBOutput_1 += ";databaseName=" + "SUPERVISION_RESEAU";

				}
				url_tDBOutput_1 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				dbUser_tDBOutput_1 = "user_talend";

				final String decryptedPassword_tDBOutput_1 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:pW7NjznAy87qQumDHjK78E2HciRE+e8fMwyOaSgvVxAl7EHDjbaK");

				String dbPwd_tDBOutput_1 = decryptedPassword_tDBOutput_1;
				conn_tDBOutput_1 = java.sql.DriverManager.getConnection(url_tDBOutput_1, dbUser_tDBOutput_1,
						dbPwd_tDBOutput_1);

				resourceMap.put("conn_tDBOutput_1", conn_tDBOutput_1);

				conn_tDBOutput_1.setAutoCommit(false);
				int commitEvery_tDBOutput_1 = 10000;
				int commitCounter_tDBOutput_1 = 0;

				int batchSize_tDBOutput_1 = 10000;
				int batchSizeCounter_tDBOutput_1 = 0;

				if (dbschema_tDBOutput_1 == null || dbschema_tDBOutput_1.trim().length() == 0) {
					tableName_tDBOutput_1 = "FACT_NETWORK_MONITORING";
				} else {
					tableName_tDBOutput_1 = dbschema_tDBOutput_1 + "].[" + "FACT_NETWORK_MONITORING";
				}
				int count_tDBOutput_1 = 0;

				try (java.sql.Statement stmtClear_tDBOutput_1 = conn_tDBOutput_1.createStatement()) {
					stmtClear_tDBOutput_1.executeUpdate("DELETE FROM [" + tableName_tDBOutput_1 + "]");
				}
				String insert_tDBOutput_1 = "INSERT INTO [" + tableName_tDBOutput_1
						+ "] ([date_key],[time_key],[device_key],[interface_key],[metric_key],[event_key],[vpn_key],[route_key],[neighbor_key],[status_key],[value],[threshold],[baseline],[deviation],[rx_bytes],[tx_bytes],[rx_packets],[tx_packets],[rx_errors],[tx_errors],[rx_discards],[tx_discards],[uptime_seconds],[cpu_percent],[memory_percent],[disk_usage_percent],[ram_total],[disk_capacity],[active_sessions],[session_setup_rate],[response_time_ms],[packet_loss_percent],[metric_value],[neighbor_priority],[route_metric],[admin_status_code],[oper_status_code],[interface_type],[mtu],[speed_bps]) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)";
				java.sql.PreparedStatement pstmt_tDBOutput_1 = conn_tDBOutput_1.prepareStatement(insert_tDBOutput_1);
				resourceMap.put("pstmt_tDBOutput_1", pstmt_tDBOutput_1);

				/**
				 * [tDBOutput_1 begin ] stop
				 */

				/**
				 * [tUnite_1 begin ] start
				 */

				ok_Hash.put("tUnite_1", false);
				start_Hash.put("tUnite_1", System.currentTimeMillis());

				currentComponent = "tUnite_1";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "fact_system", "out1");
				}

				int tos_count_tUnite_1 = 0;

				int nb_line_tUnite_1 = 0;

				/**
				 * [tUnite_1 begin ] stop
				 */

				/**
				 * [tMap_1 begin ] start
				 */

				ok_Hash.put("tMap_1", false);
				start_Hash.put("tMap_1", System.currentTimeMillis());

				currentComponent = "tMap_1";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row1");
				}

				int tos_count_tMap_1 = 0;

// ###############################
// # Lookup's keys initialization

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row2Struct> tHash_Lookup_row2 = null;

				row2Struct row2HashKey = new row2Struct();
				row2Struct row2Default = new row2Struct();

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row3Struct> tHash_Lookup_row3 = null;

				row3Struct row3HashKey = new row3Struct();
				row3Struct row3Default = new row3Struct();

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row4Struct> tHash_Lookup_row4 = null;

				row4Struct row4HashKey = new row4Struct();
				row4Struct row4Default = new row4Struct();
// ###############################        

// ###############################
// # Vars initialization
				class Var__tMap_1__Struct {
				}
				Var__tMap_1__Struct Var__tMap_1 = new Var__tMap_1__Struct();
// ###############################

// ###############################
// # Outputs initialization
				fact_systemStruct fact_system_tmp = new fact_systemStruct();
// ###############################

				/**
				 * [tMap_1 begin ] stop
				 */

				/**
				 * [tDBInput_1 begin ] start
				 */

				ok_Hash.put("tDBInput_1", false);
				start_Hash.put("tDBInput_1", System.currentTimeMillis());

				currentComponent = "tDBInput_1";

				int tos_count_tDBInput_1 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_1 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_1 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_1 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_1, talendToDBArray_tDBInput_1);
				int nb_line_tDBInput_1 = 0;
				java.sql.Connection conn_tDBInput_1 = null;
				String driverClass_tDBInput_1 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_1 = java.lang.Class.forName(driverClass_tDBInput_1);
				String dbUser_tDBInput_1 = "user_talend";

				final String decryptedPassword_tDBInput_1 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:c3lsSmxd0XCCZns7xO8X7dJpDmASpF3QAMy0kfeIjHdyaJqhGlDm");

				String dbPwd_tDBInput_1 = decryptedPassword_tDBInput_1;

				String port_tDBInput_1 = "";
				String dbname_tDBInput_1 = "Attijari_ETL";
				String url_tDBInput_1 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_1)) {
					url_tDBInput_1 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_1)) {
					url_tDBInput_1 += ";databaseName=" + "Attijari_ETL";
				}
				url_tDBInput_1 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_1 = "dbo";

				conn_tDBInput_1 = java.sql.DriverManager.getConnection(url_tDBInput_1, dbUser_tDBInput_1,
						dbPwd_tDBInput_1);

				java.sql.Statement stmt_tDBInput_1 = conn_tDBInput_1.createStatement();

				String dbquery_tDBInput_1 = "SELECT dbo.ETL_System_Metrics.timestamp,\n		dbo.ETL_System_Metrics.device,\n		dbo.ETL_System_Metrics.ip_address,\n		dbo.ET"
						+ "L_System_Metrics.uptime_seconds,\n		dbo.ETL_System_Metrics.cpu_percent,\n		dbo.ETL_System_Metrics.memory_percent,\n		dbo.ET"
						+ "L_System_Metrics.ram_total,\n		dbo.ETL_System_Metrics.disk_usage_percent,\n		dbo.ETL_System_Metrics.disk_capacity,\n		dbo.E"
						+ "TL_System_Metrics.active_sessions,\n		dbo.ETL_System_Metrics.session_setup_rate\nFROM	dbo.ETL_System_Metrics";

				globalMap.put("tDBInput_1_QUERY", dbquery_tDBInput_1);
				java.sql.ResultSet rs_tDBInput_1 = null;

				try {
					rs_tDBInput_1 = stmt_tDBInput_1.executeQuery(dbquery_tDBInput_1);
					java.sql.ResultSetMetaData rsmd_tDBInput_1 = rs_tDBInput_1.getMetaData();
					int colQtyInRs_tDBInput_1 = rsmd_tDBInput_1.getColumnCount();

					String tmpContent_tDBInput_1 = null;

					while (rs_tDBInput_1.next()) {
						nb_line_tDBInput_1++;

						if (colQtyInRs_tDBInput_1 < 1) {
							row1.timestamp = null;
						} else {

							row1.timestamp = mssqlGTU_tDBInput_1.getDate(rsmd_tDBInput_1, rs_tDBInput_1, 1);

						}
						if (colQtyInRs_tDBInput_1 < 2) {
							row1.device = null;
						} else {

							tmpContent_tDBInput_1 = rs_tDBInput_1.getString(2);
							if (tmpContent_tDBInput_1 != null) {
								if (talendToDBList_tDBInput_1.contains(
										rsmd_tDBInput_1.getColumnTypeName(2).toUpperCase(java.util.Locale.ENGLISH))) {
									row1.device = FormatterUtils.formatUnwithE(tmpContent_tDBInput_1);
								} else {
									row1.device = tmpContent_tDBInput_1;
								}
							} else {
								row1.device = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 3) {
							row1.ip_address = null;
						} else {

							tmpContent_tDBInput_1 = rs_tDBInput_1.getString(3);
							if (tmpContent_tDBInput_1 != null) {
								if (talendToDBList_tDBInput_1.contains(
										rsmd_tDBInput_1.getColumnTypeName(3).toUpperCase(java.util.Locale.ENGLISH))) {
									row1.ip_address = FormatterUtils.formatUnwithE(tmpContent_tDBInput_1);
								} else {
									row1.ip_address = tmpContent_tDBInput_1;
								}
							} else {
								row1.ip_address = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 4) {
							row1.uptime_seconds = null;
						} else {

							row1.uptime_seconds = rs_tDBInput_1.getBigDecimal(4);
							if (rs_tDBInput_1.wasNull()) {
								row1.uptime_seconds = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 5) {
							row1.cpu_percent = null;
						} else {

							row1.cpu_percent = rs_tDBInput_1.getBigDecimal(5);
							if (rs_tDBInput_1.wasNull()) {
								row1.cpu_percent = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 6) {
							row1.memory_percent = null;
						} else {

							row1.memory_percent = rs_tDBInput_1.getBigDecimal(6);
							if (rs_tDBInput_1.wasNull()) {
								row1.memory_percent = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 7) {
							row1.ram_total = null;
						} else {

							row1.ram_total = rs_tDBInput_1.getLong(7);
							if (rs_tDBInput_1.wasNull()) {
								row1.ram_total = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 8) {
							row1.disk_usage_percent = null;
						} else {

							row1.disk_usage_percent = rs_tDBInput_1.getBigDecimal(8);
							if (rs_tDBInput_1.wasNull()) {
								row1.disk_usage_percent = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 9) {
							row1.disk_capacity = null;
						} else {

							row1.disk_capacity = rs_tDBInput_1.getLong(9);
							if (rs_tDBInput_1.wasNull()) {
								row1.disk_capacity = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 10) {
							row1.active_sessions = null;
						} else {

							row1.active_sessions = rs_tDBInput_1.getInt(10);
							if (rs_tDBInput_1.wasNull()) {
								row1.active_sessions = null;
							}
						}
						if (colQtyInRs_tDBInput_1 < 11) {
							row1.session_setup_rate = null;
						} else {

							row1.session_setup_rate = rs_tDBInput_1.getBigDecimal(11);
							if (rs_tDBInput_1.wasNull()) {
								row1.session_setup_rate = null;
							}
						}

						/**
						 * [tDBInput_1 begin ] stop
						 */

						/**
						 * [tDBInput_1 main ] start
						 */

						currentComponent = "tDBInput_1";

						tos_count_tDBInput_1++;

						/**
						 * [tDBInput_1 main ] stop
						 */

						/**
						 * [tDBInput_1 process_data_begin ] start
						 */

						currentComponent = "tDBInput_1";

						/**
						 * [tDBInput_1 process_data_begin ] stop
						 */

						/**
						 * [tMap_1 main ] start
						 */

						currentComponent = "tMap_1";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row1"

							);
						}

						boolean hasCasePrimitiveKeyWithNull_tMap_1 = false;

						// ###############################
						// # Input tables (lookups)
						boolean rejectedInnerJoin_tMap_1 = false;
						boolean mainRowRejected_tMap_1 = false;

						///////////////////////////////////////////////
						// Starting Lookup Table "row2"
						///////////////////////////////////////////////

						boolean forceLooprow2 = false;

						row2Struct row2ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_1) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_1 = false;

							row2HashKey.device_name = row1.device;

							row2HashKey.hashCodeDirty = true;

							tDBInput_2Process(globalMap);

							tHash_Lookup_row2 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row2Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row2Struct>) globalMap
									.get("tHash_Lookup_row2"));

							tHash_Lookup_row2.initGet();

							tHash_Lookup_row2.lookup(row2HashKey);

						} // G_TM_M_020

						if (tHash_Lookup_row2 != null && tHash_Lookup_row2.getCount(row2HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup 'row2'
							// and it contains more one result from keys : row2.device_name = '" +
							// row2HashKey.device_name + "'");
						} // G 071

						row2Struct row2 = null;

						row2Struct fromLookup_row2 = null;
						row2 = row2Default;

						if (tHash_Lookup_row2 != null && tHash_Lookup_row2.hasNext()) { // G 099

							fromLookup_row2 = tHash_Lookup_row2.next();

						} // G 099

						if (fromLookup_row2 != null) {
							row2 = fromLookup_row2;
						}

						///////////////////////////////////////////////
						// Starting Lookup Table "row3"
						///////////////////////////////////////////////

						boolean forceLooprow3 = false;

						row3Struct row3ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_1) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_1 = false;

							row3HashKey.full_date = TalendDate.parseDate("dd-MM-yyyy",
									TalendDate.formatDate("dd-MM-yyyy", row1.timestamp)) == null
											? null
											: new java.util.Date(TalendDate
													.parseDate("dd-MM-yyyy",
															TalendDate.formatDate("dd-MM-yyyy", row1.timestamp))
													.getTime());

							row3HashKey.hashCodeDirty = true;

							tDBInput_3Process(globalMap);

							tHash_Lookup_row3 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row3Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row3Struct>) globalMap
									.get("tHash_Lookup_row3"));

							tHash_Lookup_row3.initGet();

							tHash_Lookup_row3.lookup(row3HashKey);

						} // G_TM_M_020

						if (tHash_Lookup_row3 != null && tHash_Lookup_row3.getCount(row3HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup 'row3'
							// and it contains more one result from keys : row3.full_date = '" +
							// row3HashKey.full_date + "'");
						} // G 071

						row3Struct row3 = null;

						row3Struct fromLookup_row3 = null;
						row3 = row3Default;

						if (tHash_Lookup_row3 != null && tHash_Lookup_row3.hasNext()) { // G 099

							fromLookup_row3 = tHash_Lookup_row3.next();

						} // G 099

						if (fromLookup_row3 != null) {
							row3 = fromLookup_row3;
						}

						///////////////////////////////////////////////
						// Starting Lookup Table "row4"
						///////////////////////////////////////////////

						boolean forceLooprow4 = false;

						row4Struct row4ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_1) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_1 = false;

							Object exprKeyValue_row4__heure = TalendDate.getPartOfDate("HOUR", row1.timestamp);
							if (exprKeyValue_row4__heure == null) {
								hasCasePrimitiveKeyWithNull_tMap_1 = true;
							} else {
								row4HashKey.heure = (int) (Integer) exprKeyValue_row4__heure;
							}

							Object exprKeyValue_row4__minute = TalendDate.getPartOfDate("MINUTE", row1.timestamp);
							if (exprKeyValue_row4__minute == null) {
								hasCasePrimitiveKeyWithNull_tMap_1 = true;
							} else {
								row4HashKey.minute = (int) (Integer) exprKeyValue_row4__minute;
							}

							Object exprKeyValue_row4__seconde = TalendDate.getPartOfDate("SECOND", row1.timestamp);
							if (exprKeyValue_row4__seconde == null) {
								hasCasePrimitiveKeyWithNull_tMap_1 = true;
							} else {
								row4HashKey.seconde = (int) (Integer) exprKeyValue_row4__seconde;
							}

							row4HashKey.hashCodeDirty = true;

							if (!hasCasePrimitiveKeyWithNull_tMap_1) { // G_TM_M_091

								tDBInput_4Process(globalMap);

								tHash_Lookup_row4 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row4Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row4Struct>) globalMap
										.get("tHash_Lookup_row4"));

								tHash_Lookup_row4.initGet();

								tHash_Lookup_row4.lookup(row4HashKey);

							} // G_TM_M_091

						} // G_TM_M_020

						if (tHash_Lookup_row4 != null && tHash_Lookup_row4.getCount(row4HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup 'row4'
							// and it contains more one result from keys : row4.heure = '" +
							// row4HashKey.heure + "', row4.minute = '" + row4HashKey.minute + "',
							// row4.seconde = '" + row4HashKey.seconde + "'");
						} // G 071

						row4Struct row4 = null;

						row4Struct fromLookup_row4 = null;
						row4 = row4Default;

						if (tHash_Lookup_row4 != null && tHash_Lookup_row4.hasNext()) { // G 099

							fromLookup_row4 = tHash_Lookup_row4.next();

						} // G 099

						if (fromLookup_row4 != null) {
							row4 = fromLookup_row4;
						}

						// ###############################
						{ // start of Var scope

							// ###############################
							// # Vars tables

							Var__tMap_1__Struct Var = Var__tMap_1;// ###############################
							// ###############################
							// # Output tables

							fact_system = null;

// # Output table : 'fact_system'
							fact_system_tmp.date_key = row3.date_key;
							fact_system_tmp.time_key = row4.time_key;
							fact_system_tmp.device_key = row2.device_key;
							fact_system_tmp.interface_key = null;
							fact_system_tmp.metric_key = null;
							fact_system_tmp.event_key = null;
							fact_system_tmp.vpn_key = null;
							fact_system_tmp.route_key = null;
							fact_system_tmp.neighbor_key = null;
							fact_system_tmp.status_key = null;
							fact_system_tmp.value = null;
							fact_system_tmp.threshold = null;
							fact_system_tmp.baseline = null;
							fact_system_tmp.deviation = null;
							fact_system_tmp.rx_bytes = null;
							fact_system_tmp.tx_bytes = null;
							fact_system_tmp.rx_packets = null;
							fact_system_tmp.tx_packets = null;
							fact_system_tmp.rx_errors = null;
							fact_system_tmp.tx_errors = null;
							fact_system_tmp.rx_discards = null;
							fact_system_tmp.tx_discards = null;
							fact_system_tmp.uptime_seconds = row1.uptime_seconds;
							fact_system_tmp.cpu_percent = row1.cpu_percent;
							fact_system_tmp.memory_percent = row1.memory_percent;
							fact_system_tmp.disk_usage_percent = row1.disk_usage_percent;
							fact_system_tmp.ram_total = row1.ram_total;
							fact_system_tmp.disk_capacity = row1.disk_capacity;
							fact_system_tmp.active_sessions = row1.active_sessions;
							fact_system_tmp.session_setup_rate = row1.session_setup_rate;
							fact_system_tmp.response_time_ms = null;
							fact_system_tmp.packet_loss_percent = null;
							fact_system_tmp.metric_value = null;
							fact_system_tmp.neighbor_priority = null;
							fact_system_tmp.route_metric = null;
							fact_system_tmp.admin_status_code = null;
							fact_system_tmp.oper_status_code = null;
							fact_system_tmp.interface_type = null;
							fact_system_tmp.mtu = null;
							fact_system_tmp.speed_bps = null;
							fact_system = fact_system_tmp;
// ###############################

						} // end of Var scope

						rejectedInnerJoin_tMap_1 = false;

						tos_count_tMap_1++;

						/**
						 * [tMap_1 main ] stop
						 */

						/**
						 * [tMap_1 process_data_begin ] start
						 */

						currentComponent = "tMap_1";

						/**
						 * [tMap_1 process_data_begin ] stop
						 */
// Start of branch "fact_system"
						if (fact_system != null) {

							/**
							 * [tUnite_1 main ] start
							 */

							currentComponent = "tUnite_1";

							if (execStat) {
								runStat.updateStatOnConnection(iterateId, 1, 1

										, "fact_system"

								);
							}

//////////

// for output
							row9 = new row9Struct();

							row9.date_key = fact_system.date_key;
							row9.time_key = fact_system.time_key;
							row9.device_key = fact_system.device_key;
							row9.interface_key = fact_system.interface_key;
							row9.metric_key = fact_system.metric_key;
							row9.event_key = fact_system.event_key;
							row9.vpn_key = fact_system.vpn_key;
							row9.route_key = fact_system.route_key;
							row9.neighbor_key = fact_system.neighbor_key;
							row9.status_key = fact_system.status_key;
							row9.value = fact_system.value;
							row9.threshold = fact_system.threshold;
							row9.baseline = fact_system.baseline;
							row9.deviation = fact_system.deviation;
							row9.rx_bytes = fact_system.rx_bytes;
							row9.tx_bytes = fact_system.tx_bytes;
							row9.rx_packets = fact_system.rx_packets;
							row9.tx_packets = fact_system.tx_packets;
							row9.rx_errors = fact_system.rx_errors;
							row9.tx_errors = fact_system.tx_errors;
							row9.rx_discards = fact_system.rx_discards;
							row9.tx_discards = fact_system.tx_discards;
							row9.uptime_seconds = fact_system.uptime_seconds;
							row9.cpu_percent = fact_system.cpu_percent;
							row9.memory_percent = fact_system.memory_percent;
							row9.disk_usage_percent = fact_system.disk_usage_percent;
							row9.ram_total = fact_system.ram_total;
							row9.disk_capacity = fact_system.disk_capacity;
							row9.active_sessions = fact_system.active_sessions;
							row9.session_setup_rate = fact_system.session_setup_rate;
							row9.response_time_ms = fact_system.response_time_ms;
							row9.packet_loss_percent = fact_system.packet_loss_percent;
							row9.metric_value = fact_system.metric_value;
							row9.neighbor_priority = fact_system.neighbor_priority;
							row9.route_metric = fact_system.route_metric;
							row9.admin_status_code = fact_system.admin_status_code;
							row9.oper_status_code = fact_system.oper_status_code;
							row9.interface_type = fact_system.interface_type;
							row9.mtu = fact_system.mtu;
							row9.speed_bps = fact_system.speed_bps;

							nb_line_tUnite_1++;

//////////

							tos_count_tUnite_1++;

							/**
							 * [tUnite_1 main ] stop
							 */

							/**
							 * [tUnite_1 process_data_begin ] start
							 */

							currentComponent = "tUnite_1";

							/**
							 * [tUnite_1 process_data_begin ] stop
							 */

							/**
							 * [tDBOutput_1 main ] start
							 */

							currentComponent = "tDBOutput_1";

							if (execStat) {
								runStat.updateStatOnConnection(iterateId, 1, 1

										, "row9"

								);
							}

							whetherReject_tDBOutput_1 = false;
							pstmt_tDBOutput_1.setInt(1, row9.date_key);

							pstmt_tDBOutput_1.setInt(2, row9.time_key);

							pstmt_tDBOutput_1.setInt(3, row9.device_key);

							if (row9.interface_key == null) {
								pstmt_tDBOutput_1.setNull(4, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(4, row9.interface_key);
							}

							if (row9.metric_key == null) {
								pstmt_tDBOutput_1.setNull(5, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(5, row9.metric_key);
							}

							if (row9.event_key == null) {
								pstmt_tDBOutput_1.setNull(6, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(6, row9.event_key);
							}

							if (row9.vpn_key == null) {
								pstmt_tDBOutput_1.setNull(7, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(7, row9.vpn_key);
							}

							if (row9.route_key == null) {
								pstmt_tDBOutput_1.setNull(8, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(8, row9.route_key);
							}

							if (row9.neighbor_key == null) {
								pstmt_tDBOutput_1.setNull(9, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(9, row9.neighbor_key);
							}

							if (row9.status_key == null) {
								pstmt_tDBOutput_1.setNull(10, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(10, row9.status_key);
							}

							pstmt_tDBOutput_1.setBigDecimal(11, row9.value);

							pstmt_tDBOutput_1.setBigDecimal(12, row9.threshold);

							pstmt_tDBOutput_1.setBigDecimal(13, row9.baseline);

							pstmt_tDBOutput_1.setBigDecimal(14, row9.deviation);

							if (row9.rx_bytes == null) {
								pstmt_tDBOutput_1.setNull(15, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(15, row9.rx_bytes);
							}

							if (row9.tx_bytes == null) {
								pstmt_tDBOutput_1.setNull(16, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(16, row9.tx_bytes);
							}

							if (row9.rx_packets == null) {
								pstmt_tDBOutput_1.setNull(17, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(17, row9.rx_packets);
							}

							if (row9.tx_packets == null) {
								pstmt_tDBOutput_1.setNull(18, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(18, row9.tx_packets);
							}

							if (row9.rx_errors == null) {
								pstmt_tDBOutput_1.setNull(19, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(19, row9.rx_errors);
							}

							if (row9.tx_errors == null) {
								pstmt_tDBOutput_1.setNull(20, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(20, row9.tx_errors);
							}

							if (row9.rx_discards == null) {
								pstmt_tDBOutput_1.setNull(21, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(21, row9.rx_discards);
							}

							if (row9.tx_discards == null) {
								pstmt_tDBOutput_1.setNull(22, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(22, row9.tx_discards);
							}

							pstmt_tDBOutput_1.setBigDecimal(23, row9.uptime_seconds);

							pstmt_tDBOutput_1.setBigDecimal(24, row9.cpu_percent);

							pstmt_tDBOutput_1.setBigDecimal(25, row9.memory_percent);

							pstmt_tDBOutput_1.setBigDecimal(26, row9.disk_usage_percent);

							if (row9.ram_total == null) {
								pstmt_tDBOutput_1.setNull(27, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(27, row9.ram_total);
							}

							if (row9.disk_capacity == null) {
								pstmt_tDBOutput_1.setNull(28, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(28, row9.disk_capacity);
							}

							if (row9.active_sessions == null) {
								pstmt_tDBOutput_1.setNull(29, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(29, row9.active_sessions);
							}

							pstmt_tDBOutput_1.setBigDecimal(30, row9.session_setup_rate);

							pstmt_tDBOutput_1.setBigDecimal(31, row9.response_time_ms);

							pstmt_tDBOutput_1.setBigDecimal(32, row9.packet_loss_percent);

							pstmt_tDBOutput_1.setBigDecimal(33, row9.metric_value);

							if (row9.neighbor_priority == null) {
								pstmt_tDBOutput_1.setNull(34, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(34, row9.neighbor_priority);
							}

							if (row9.route_metric == null) {
								pstmt_tDBOutput_1.setNull(35, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(35, row9.route_metric);
							}

							if (row9.admin_status_code == null) {
								pstmt_tDBOutput_1.setNull(36, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setShort(36, row9.admin_status_code);
							}

							if (row9.oper_status_code == null) {
								pstmt_tDBOutput_1.setNull(37, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setShort(37, row9.oper_status_code);
							}

							if (row9.interface_type == null) {
								pstmt_tDBOutput_1.setNull(38, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(38, row9.interface_type);
							}

							if (row9.mtu == null) {
								pstmt_tDBOutput_1.setNull(39, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(39, row9.mtu);
							}

							if (row9.speed_bps == null) {
								pstmt_tDBOutput_1.setNull(40, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(40, row9.speed_bps);
							}

							pstmt_tDBOutput_1.addBatch();
							nb_line_tDBOutput_1++;

							batchSizeCounter_tDBOutput_1++;

							////////// batch execute by batch size///////
							class LimitBytesHelper_tDBOutput_1 {
								public int limitBytePart1(int counter, java.sql.PreparedStatement pstmt_tDBOutput_1)
										throws Exception {
									try {

										for (int countEach_tDBOutput_1 : pstmt_tDBOutput_1.executeBatch()) {
											if (countEach_tDBOutput_1 == -2 || countEach_tDBOutput_1 == -3) {
												break;
											}
											counter += countEach_tDBOutput_1;
										}

									} catch (java.sql.BatchUpdateException e) {
										globalMap.put("tDBOutput_1_ERROR_MESSAGE", e.getMessage());

										int countSum_tDBOutput_1 = 0;
										for (int countEach_tDBOutput_1 : e.getUpdateCounts()) {
											counter += (countEach_tDBOutput_1 < 0 ? 0 : countEach_tDBOutput_1);
										}

										System.err.println(e.getMessage());

									}
									return counter;
								}

								public int limitBytePart2(int counter, java.sql.PreparedStatement pstmt_tDBOutput_1)
										throws Exception {
									try {

										for (int countEach_tDBOutput_1 : pstmt_tDBOutput_1.executeBatch()) {
											if (countEach_tDBOutput_1 == -2 || countEach_tDBOutput_1 == -3) {
												break;
											}
											counter += countEach_tDBOutput_1;
										}

									} catch (java.sql.BatchUpdateException e) {
										globalMap.put("tDBOutput_1_ERROR_MESSAGE", e.getMessage());

										for (int countEach_tDBOutput_1 : e.getUpdateCounts()) {
											counter += (countEach_tDBOutput_1 < 0 ? 0 : countEach_tDBOutput_1);
										}

										System.err.println(e.getMessage());

									}
									return counter;
								}
							}
							if ((batchSize_tDBOutput_1 > 0)
									&& (batchSize_tDBOutput_1 <= batchSizeCounter_tDBOutput_1)) {

								insertedCount_tDBOutput_1 = new LimitBytesHelper_tDBOutput_1()
										.limitBytePart1(insertedCount_tDBOutput_1, pstmt_tDBOutput_1);
								rowsToCommitCount_tDBOutput_1 = insertedCount_tDBOutput_1;

								batchSizeCounter_tDBOutput_1 = 0;
							}

							//////////// commit every////////////

							commitCounter_tDBOutput_1++;
							if (commitEvery_tDBOutput_1 <= commitCounter_tDBOutput_1) {
								if ((batchSize_tDBOutput_1 > 0) && (batchSizeCounter_tDBOutput_1 > 0)) {

									insertedCount_tDBOutput_1 = new LimitBytesHelper_tDBOutput_1()
											.limitBytePart1(insertedCount_tDBOutput_1, pstmt_tDBOutput_1);

									batchSizeCounter_tDBOutput_1 = 0;
								}
								if (rowsToCommitCount_tDBOutput_1 != 0) {

								}
								conn_tDBOutput_1.commit();
								if (rowsToCommitCount_tDBOutput_1 != 0) {

									rowsToCommitCount_tDBOutput_1 = 0;
								}
								commitCounter_tDBOutput_1 = 0;
							}

							tos_count_tDBOutput_1++;

							/**
							 * [tDBOutput_1 main ] stop
							 */

							/**
							 * [tDBOutput_1 process_data_begin ] start
							 */

							currentComponent = "tDBOutput_1";

							/**
							 * [tDBOutput_1 process_data_begin ] stop
							 */

							/**
							 * [tDBOutput_1 process_data_end ] start
							 */

							currentComponent = "tDBOutput_1";

							/**
							 * [tDBOutput_1 process_data_end ] stop
							 */

							/**
							 * [tUnite_1 process_data_end ] start
							 */

							currentComponent = "tUnite_1";

							/**
							 * [tUnite_1 process_data_end ] stop
							 */

						} // End of branch "fact_system"

						/**
						 * [tMap_1 process_data_end ] start
						 */

						currentComponent = "tMap_1";

						/**
						 * [tMap_1 process_data_end ] stop
						 */

						/**
						 * [tDBInput_1 process_data_end ] start
						 */

						currentComponent = "tDBInput_1";

						/**
						 * [tDBInput_1 process_data_end ] stop
						 */

						/**
						 * [tDBInput_1 end ] start
						 */

						currentComponent = "tDBInput_1";

					}
				} finally {
					if (rs_tDBInput_1 != null) {
						rs_tDBInput_1.close();
					}
					if (stmt_tDBInput_1 != null) {
						stmt_tDBInput_1.close();
					}
					if (conn_tDBInput_1 != null && !conn_tDBInput_1.isClosed()) {

						conn_tDBInput_1.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_1_NB_LINE", nb_line_tDBInput_1);

				ok_Hash.put("tDBInput_1", true);
				end_Hash.put("tDBInput_1", System.currentTimeMillis());

				/**
				 * [tDBInput_1 end ] stop
				 */

				/**
				 * [tMap_1 end ] start
				 */

				currentComponent = "tMap_1";

// ###############################
// # Lookup hashes releasing
				if (tHash_Lookup_row2 != null) {
					tHash_Lookup_row2.endGet();
				}
				globalMap.remove("tHash_Lookup_row2");

				if (tHash_Lookup_row3 != null) {
					tHash_Lookup_row3.endGet();
				}
				globalMap.remove("tHash_Lookup_row3");

				if (tHash_Lookup_row4 != null) {
					tHash_Lookup_row4.endGet();
				}
				globalMap.remove("tHash_Lookup_row4");

// ###############################      

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row1");
				}

				ok_Hash.put("tMap_1", true);
				end_Hash.put("tMap_1", System.currentTimeMillis());

				/**
				 * [tMap_1 end ] stop
				 */

				/**
				 * [tMap_2 begin ] start
				 */

				ok_Hash.put("tMap_2", false);
				start_Hash.put("tMap_2", System.currentTimeMillis());

				currentComponent = "tMap_2";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row5");
				}

				int tos_count_tMap_2 = 0;

// ###############################
// # Lookup's keys initialization

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row6Struct> tHash_Lookup_row6 = null;

				row6Struct row6HashKey = new row6Struct();
				row6Struct row6Default = new row6Struct();

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row5_0Struct> tHash_Lookup_row5_0 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row5_0Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row5_0Struct>) globalMap
						.get("tHash_Lookup_row5_0"));

				row5_0Struct row5_0HashKey = new row5_0Struct();
				row5_0Struct row5_0Default = new row5_0Struct();

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row7Struct> tHash_Lookup_row7 = null;

				row7Struct row7HashKey = new row7Struct();
				row7Struct row7Default = new row7Struct();

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row8Struct> tHash_Lookup_row8 = null;

				row8Struct row8HashKey = new row8Struct();
				row8Struct row8Default = new row8Struct();
// ###############################        

// ###############################
// # Vars initialization
				class Var__tMap_2__Struct {
				}
				Var__tMap_2__Struct Var__tMap_2 = new Var__tMap_2__Struct();
// ###############################

// ###############################
// # Outputs initialization
				out1Struct out1_tmp = new out1Struct();
// ###############################

				/**
				 * [tMap_2 begin ] stop
				 */

				/**
				 * [tDBInput_5 begin ] start
				 */

				ok_Hash.put("tDBInput_5", false);
				start_Hash.put("tDBInput_5", System.currentTimeMillis());

				currentComponent = "tDBInput_5";

				int tos_count_tDBInput_5 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_5 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_5 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_5 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_5, talendToDBArray_tDBInput_5);
				int nb_line_tDBInput_5 = 0;
				java.sql.Connection conn_tDBInput_5 = null;
				String driverClass_tDBInput_5 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_5 = java.lang.Class.forName(driverClass_tDBInput_5);
				String dbUser_tDBInput_5 = "user_talend";

				final String decryptedPassword_tDBInput_5 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:8FaPZgkfrHhtnFR6G8XWtuL16xVIU4NfqMP4c8uWO9gxyQfKqlfo");

				String dbPwd_tDBInput_5 = decryptedPassword_tDBInput_5;

				String port_tDBInput_5 = "";
				String dbname_tDBInput_5 = "Attijari_ETL";
				String url_tDBInput_5 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_5)) {
					url_tDBInput_5 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_5)) {
					url_tDBInput_5 += ";databaseName=" + "Attijari_ETL";
				}
				url_tDBInput_5 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_5 = "dbo";

				conn_tDBInput_5 = java.sql.DriverManager.getConnection(url_tDBInput_5, dbUser_tDBInput_5,
						dbPwd_tDBInput_5);

				java.sql.Statement stmt_tDBInput_5 = conn_tDBInput_5.createStatement();

				String dbquery_tDBInput_5 = "SELECT dbo.ETL_Interface_Status.timestamp,\n		dbo.ETL_Interface_Status.device,\n		dbo.ETL_Interface_Status.ip_address,\n		"
						+ "dbo.ETL_Interface_Status.interface_index,\n		dbo.ETL_Interface_Status.interface_name,\n		dbo.ETL_Interface_Status.admin_st"
						+ "atus,\n		dbo.ETL_Interface_Status.oper_status,\n		dbo.ETL_Interface_Status.status\nFROM	dbo.ETL_Interface_Status";

				globalMap.put("tDBInput_5_QUERY", dbquery_tDBInput_5);
				java.sql.ResultSet rs_tDBInput_5 = null;

				try {
					rs_tDBInput_5 = stmt_tDBInput_5.executeQuery(dbquery_tDBInput_5);
					java.sql.ResultSetMetaData rsmd_tDBInput_5 = rs_tDBInput_5.getMetaData();
					int colQtyInRs_tDBInput_5 = rsmd_tDBInput_5.getColumnCount();

					String tmpContent_tDBInput_5 = null;

					while (rs_tDBInput_5.next()) {
						nb_line_tDBInput_5++;

						if (colQtyInRs_tDBInput_5 < 1) {
							row5.timestamp = null;
						} else {

							row5.timestamp = mssqlGTU_tDBInput_5.getDate(rsmd_tDBInput_5, rs_tDBInput_5, 1);

						}
						if (colQtyInRs_tDBInput_5 < 2) {
							row5.device = null;
						} else {

							tmpContent_tDBInput_5 = rs_tDBInput_5.getString(2);
							if (tmpContent_tDBInput_5 != null) {
								if (talendToDBList_tDBInput_5.contains(
										rsmd_tDBInput_5.getColumnTypeName(2).toUpperCase(java.util.Locale.ENGLISH))) {
									row5.device = FormatterUtils.formatUnwithE(tmpContent_tDBInput_5);
								} else {
									row5.device = tmpContent_tDBInput_5;
								}
							} else {
								row5.device = null;
							}
						}
						if (colQtyInRs_tDBInput_5 < 3) {
							row5.ip_address = null;
						} else {

							tmpContent_tDBInput_5 = rs_tDBInput_5.getString(3);
							if (tmpContent_tDBInput_5 != null) {
								if (talendToDBList_tDBInput_5.contains(
										rsmd_tDBInput_5.getColumnTypeName(3).toUpperCase(java.util.Locale.ENGLISH))) {
									row5.ip_address = FormatterUtils.formatUnwithE(tmpContent_tDBInput_5);
								} else {
									row5.ip_address = tmpContent_tDBInput_5;
								}
							} else {
								row5.ip_address = null;
							}
						}
						if (colQtyInRs_tDBInput_5 < 4) {
							row5.interface_index = null;
						} else {

							row5.interface_index = rs_tDBInput_5.getInt(4);
							if (rs_tDBInput_5.wasNull()) {
								row5.interface_index = null;
							}
						}
						if (colQtyInRs_tDBInput_5 < 5) {
							row5.interface_name = null;
						} else {

							tmpContent_tDBInput_5 = rs_tDBInput_5.getString(5);
							if (tmpContent_tDBInput_5 != null) {
								if (talendToDBList_tDBInput_5.contains(
										rsmd_tDBInput_5.getColumnTypeName(5).toUpperCase(java.util.Locale.ENGLISH))) {
									row5.interface_name = FormatterUtils.formatUnwithE(tmpContent_tDBInput_5);
								} else {
									row5.interface_name = tmpContent_tDBInput_5;
								}
							} else {
								row5.interface_name = null;
							}
						}
						if (colQtyInRs_tDBInput_5 < 6) {
							row5.admin_status = null;
						} else {

							row5.admin_status = rs_tDBInput_5.getInt(6);
							if (rs_tDBInput_5.wasNull()) {
								row5.admin_status = null;
							}
						}
						if (colQtyInRs_tDBInput_5 < 7) {
							row5.oper_status = null;
						} else {

							row5.oper_status = rs_tDBInput_5.getInt(7);
							if (rs_tDBInput_5.wasNull()) {
								row5.oper_status = null;
							}
						}
						if (colQtyInRs_tDBInput_5 < 8) {
							row5.status = null;
						} else {

							tmpContent_tDBInput_5 = rs_tDBInput_5.getString(8);
							if (tmpContent_tDBInput_5 != null) {
								if (talendToDBList_tDBInput_5.contains(
										rsmd_tDBInput_5.getColumnTypeName(8).toUpperCase(java.util.Locale.ENGLISH))) {
									row5.status = FormatterUtils.formatUnwithE(tmpContent_tDBInput_5);
								} else {
									row5.status = tmpContent_tDBInput_5;
								}
							} else {
								row5.status = null;
							}
						}

						/**
						 * [tDBInput_5 begin ] stop
						 */

						/**
						 * [tDBInput_5 main ] start
						 */

						currentComponent = "tDBInput_5";

						tos_count_tDBInput_5++;

						/**
						 * [tDBInput_5 main ] stop
						 */

						/**
						 * [tDBInput_5 process_data_begin ] start
						 */

						currentComponent = "tDBInput_5";

						/**
						 * [tDBInput_5 process_data_begin ] stop
						 */

						/**
						 * [tMap_2 main ] start
						 */

						currentComponent = "tMap_2";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row5"

							);
						}

						boolean hasCasePrimitiveKeyWithNull_tMap_2 = false;

						// ###############################
						// # Input tables (lookups)
						boolean rejectedInnerJoin_tMap_2 = false;
						boolean mainRowRejected_tMap_2 = false;

						///////////////////////////////////////////////
						// Starting Lookup Table "row6"
						///////////////////////////////////////////////

						boolean forceLooprow6 = false;

						row6Struct row6ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_2) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_2 = false;

							row6HashKey.device_name = row5.device;

							row6HashKey.hashCodeDirty = true;

							tDBInput_6Process(globalMap);

							tHash_Lookup_row6 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row6Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row6Struct>) globalMap
									.get("tHash_Lookup_row6"));

							tHash_Lookup_row6.initGet();

							tHash_Lookup_row6.lookup(row6HashKey);

						} // G_TM_M_020

						if (tHash_Lookup_row6 != null && tHash_Lookup_row6.getCount(row6HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup 'row6'
							// and it contains more one result from keys : row6.device_name = '" +
							// row6HashKey.device_name + "'");
						} // G 071

						row6Struct row6 = null;

						row6Struct fromLookup_row6 = null;
						row6 = row6Default;

						if (tHash_Lookup_row6 != null && tHash_Lookup_row6.hasNext()) { // G 099

							fromLookup_row6 = tHash_Lookup_row6.next();

						} // G 099

						if (fromLookup_row6 != null) {
							row6 = fromLookup_row6;
						}

						///////////////////////////////////////////////
						// Starting Lookup Table "row5_0"
						///////////////////////////////////////////////

						boolean forceLooprow5_0 = false;

						row5_0Struct row5_0ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_2) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_2 = false;

							Object exprKeyValue_row5_0__interface_key = row5.interface_index;
							if (exprKeyValue_row5_0__interface_key == null) {
								hasCasePrimitiveKeyWithNull_tMap_2 = true;
							} else {
								row5_0HashKey.interface_key = (int) (Integer) exprKeyValue_row5_0__interface_key;
							}

							row5_0HashKey.interface_name = row5.interface_name;

							row5_0HashKey.device_key = row6.device_key;

							row5_0HashKey.hashCodeDirty = true;

							if (!hasCasePrimitiveKeyWithNull_tMap_2) { // G_TM_M_091

								tHash_Lookup_row5_0.lookup(row5_0HashKey);

							} // G_TM_M_091

						} // G_TM_M_020

						if (tHash_Lookup_row5_0 != null && tHash_Lookup_row5_0.getCount(row5_0HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup
							// 'row5_0' and it contains more one result from keys : row5_0.interface_key =
							// '" + row5_0HashKey.interface_key + "', row5_0.interface_name = '" +
							// row5_0HashKey.interface_name + "', row5_0.device_key = '" +
							// row5_0HashKey.device_key + "'");
						} // G 071

						row5_0Struct row5_0 = null;

						row5_0Struct fromLookup_row5_0 = null;
						row5_0 = row5_0Default;

						if (tHash_Lookup_row5_0 != null && tHash_Lookup_row5_0.hasNext()) { // G 099

							fromLookup_row5_0 = tHash_Lookup_row5_0.next();

						} // G 099

						if (fromLookup_row5_0 != null) {
							row5_0 = fromLookup_row5_0;
						}

						///////////////////////////////////////////////
						// Starting Lookup Table "row7"
						///////////////////////////////////////////////

						boolean forceLooprow7 = false;

						row7Struct row7ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_2) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_2 = false;

							row7HashKey.full_date = TalendDate.parseDate("yyyy-MM-dd",
									TalendDate.formatDate("yyyy-MM-dd", row5.timestamp) // ← row5, pas row5_0
							) == null ? null
									: new java.util.Date(TalendDate
											.parseDate("yyyy-MM-dd", TalendDate.formatDate("yyyy-MM-dd", row5.timestamp) // ←
																															// row5,
																															// pas
																															// row5_0
											).getTime());

							row7HashKey.hashCodeDirty = true;

							tDBInput_7Process(globalMap);

							tHash_Lookup_row7 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row7Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row7Struct>) globalMap
									.get("tHash_Lookup_row7"));

							tHash_Lookup_row7.initGet();

							tHash_Lookup_row7.lookup(row7HashKey);

						} // G_TM_M_020

						if (tHash_Lookup_row7 != null && tHash_Lookup_row7.getCount(row7HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup 'row7'
							// and it contains more one result from keys : row7.full_date = '" +
							// row7HashKey.full_date + "'");
						} // G 071

						row7Struct row7 = null;

						row7Struct fromLookup_row7 = null;
						row7 = row7Default;

						if (tHash_Lookup_row7 != null && tHash_Lookup_row7.hasNext()) { // G 099

							fromLookup_row7 = tHash_Lookup_row7.next();

						} // G 099

						if (fromLookup_row7 != null) {
							row7 = fromLookup_row7;
						}

						///////////////////////////////////////////////
						// Starting Lookup Table "row8"
						///////////////////////////////////////////////

						boolean forceLooprow8 = false;

						row8Struct row8ObjectFromLookup = null;

						if (!rejectedInnerJoin_tMap_2) { // G_TM_M_020

							hasCasePrimitiveKeyWithNull_tMap_2 = false;

							row8HashKey.status_code = row5.status == null ? null : row5.status.trim().toUpperCase();

							row8HashKey.hashCodeDirty = true;

							tDBInput_9Process(globalMap);

							tHash_Lookup_row8 = (org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row8Struct>) ((org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row8Struct>) globalMap
									.get("tHash_Lookup_row8"));

							tHash_Lookup_row8.initGet();

							tHash_Lookup_row8.lookup(row8HashKey);

						} // G_TM_M_020

						if (tHash_Lookup_row8 != null && tHash_Lookup_row8.getCount(row8HashKey) > 1) { // G 071

							// System.out.println("WARNING: UNIQUE MATCH is configured for the lookup 'row8'
							// and it contains more one result from keys : row8.status_code = '" +
							// row8HashKey.status_code + "'");
						} // G 071

						row8Struct row8 = null;

						row8Struct fromLookup_row8 = null;
						row8 = row8Default;

						if (tHash_Lookup_row8 != null && tHash_Lookup_row8.hasNext()) { // G 099

							fromLookup_row8 = tHash_Lookup_row8.next();

						} // G 099

						if (fromLookup_row8 != null) {
							row8 = fromLookup_row8;
						}

						// ###############################
						{ // start of Var scope

							// ###############################
							// # Vars tables

							Var__tMap_2__Struct Var = Var__tMap_2;// ###############################
							// ###############################
							// # Output tables

							out1 = null;

// # Output table : 'out1'
// # Filter conditions 
							if (

							row5_0 != null && row6 != null && row7 != null && row8 != null

							) {
								out1_tmp.date_key = row7.date_key;
								out1_tmp.time_key = 0;
								out1_tmp.device_key = row6.device_key;
								out1_tmp.interface_key = row5_0.interface_key;
								out1_tmp.metric_key = null;
								out1_tmp.event_key = null;
								out1_tmp.vpn_key = null;
								out1_tmp.route_key = null;
								out1_tmp.neighbor_key = null;
								out1_tmp.status_key = row8.status_key;
								out1_tmp.value = null;
								out1_tmp.threshold = null;
								out1_tmp.baseline = null;
								out1_tmp.deviation = null;
								out1_tmp.rx_bytes = null;
								out1_tmp.tx_bytes = null;
								out1_tmp.rx_packets = null;
								out1_tmp.tx_packets = null;
								out1_tmp.rx_errors = null;
								out1_tmp.tx_errors = null;
								out1_tmp.rx_discards = null;
								out1_tmp.tx_discards = null;
								out1_tmp.uptime_seconds = null;
								out1_tmp.cpu_percent = null;
								out1_tmp.memory_percent = null;
								out1_tmp.disk_usage_percent = null;
								out1_tmp.ram_total = null;
								out1_tmp.disk_capacity = null;
								out1_tmp.active_sessions = null;
								out1_tmp.session_setup_rate = null;
								out1_tmp.response_time_ms = null;
								out1_tmp.packet_loss_percent = null;
								out1_tmp.metric_value = null;
								out1_tmp.neighbor_priority = null;
								out1_tmp.route_metric = null;
								out1_tmp.admin_status_code = row5.admin_status == null ? null
										: row5.admin_status.shortValue();
								out1_tmp.oper_status_code = row5.oper_status == null ? null
										: row5.oper_status.shortValue();
								out1_tmp.interface_type = null;
								out1_tmp.mtu = null;
								out1_tmp.speed_bps = null;
								out1 = out1_tmp;
							} // closing filter/reject
// ###############################

						} // end of Var scope

						rejectedInnerJoin_tMap_2 = false;

						tos_count_tMap_2++;

						/**
						 * [tMap_2 main ] stop
						 */

						/**
						 * [tMap_2 process_data_begin ] start
						 */

						currentComponent = "tMap_2";

						/**
						 * [tMap_2 process_data_begin ] stop
						 */
// Start of branch "out1"
						if (out1 != null) {

							/**
							 * [tUnite_1 main ] start
							 */

							currentComponent = "tUnite_1";

							if (execStat) {
								runStat.updateStatOnConnection(iterateId, 1, 1

										, "out1"

								);
							}

//////////

// for output
							row9 = new row9Struct();

							row9.date_key = out1.date_key;
							row9.time_key = out1.time_key;
							row9.device_key = out1.device_key;
							row9.interface_key = out1.interface_key;
							row9.metric_key = out1.metric_key;
							row9.event_key = out1.event_key;
							row9.vpn_key = out1.vpn_key;
							row9.route_key = out1.route_key;
							row9.neighbor_key = out1.neighbor_key;
							row9.status_key = out1.status_key;
							row9.value = out1.value;
							row9.threshold = out1.threshold;
							row9.baseline = out1.baseline;
							row9.deviation = out1.deviation;
							row9.rx_bytes = out1.rx_bytes;
							row9.tx_bytes = out1.tx_bytes;
							row9.rx_packets = out1.rx_packets;
							row9.tx_packets = out1.tx_packets;
							row9.rx_errors = out1.rx_errors;
							row9.tx_errors = out1.tx_errors;
							row9.rx_discards = out1.rx_discards;
							row9.tx_discards = out1.tx_discards;
							row9.uptime_seconds = out1.uptime_seconds;
							row9.cpu_percent = out1.cpu_percent;
							row9.memory_percent = out1.memory_percent;
							row9.disk_usage_percent = out1.disk_usage_percent;
							row9.ram_total = out1.ram_total;
							row9.disk_capacity = out1.disk_capacity;
							row9.active_sessions = out1.active_sessions;
							row9.session_setup_rate = out1.session_setup_rate;
							row9.response_time_ms = out1.response_time_ms;
							row9.packet_loss_percent = out1.packet_loss_percent;
							row9.metric_value = out1.metric_value;
							row9.neighbor_priority = out1.neighbor_priority;
							row9.route_metric = out1.route_metric;
							row9.admin_status_code = out1.admin_status_code;
							row9.oper_status_code = out1.oper_status_code;
							row9.interface_type = out1.interface_type;
							row9.mtu = out1.mtu;
							row9.speed_bps = out1.speed_bps;

							nb_line_tUnite_1++;

//////////

							tos_count_tUnite_1++;

							/**
							 * [tUnite_1 main ] stop
							 */

							/**
							 * [tUnite_1 process_data_begin ] start
							 */

							currentComponent = "tUnite_1";

							/**
							 * [tUnite_1 process_data_begin ] stop
							 */

							/**
							 * [tDBOutput_1 main ] start
							 */

							currentComponent = "tDBOutput_1";

							if (execStat) {
								runStat.updateStatOnConnection(iterateId, 1, 1

										, "row9"

								);
							}

							whetherReject_tDBOutput_1 = false;
							pstmt_tDBOutput_1.setInt(1, row9.date_key);

							pstmt_tDBOutput_1.setInt(2, row9.time_key);

							pstmt_tDBOutput_1.setInt(3, row9.device_key);

							if (row9.interface_key == null) {
								pstmt_tDBOutput_1.setNull(4, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(4, row9.interface_key);
							}

							if (row9.metric_key == null) {
								pstmt_tDBOutput_1.setNull(5, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(5, row9.metric_key);
							}

							if (row9.event_key == null) {
								pstmt_tDBOutput_1.setNull(6, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(6, row9.event_key);
							}

							if (row9.vpn_key == null) {
								pstmt_tDBOutput_1.setNull(7, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(7, row9.vpn_key);
							}

							if (row9.route_key == null) {
								pstmt_tDBOutput_1.setNull(8, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(8, row9.route_key);
							}

							if (row9.neighbor_key == null) {
								pstmt_tDBOutput_1.setNull(9, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(9, row9.neighbor_key);
							}

							if (row9.status_key == null) {
								pstmt_tDBOutput_1.setNull(10, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(10, row9.status_key);
							}

							pstmt_tDBOutput_1.setBigDecimal(11, row9.value);

							pstmt_tDBOutput_1.setBigDecimal(12, row9.threshold);

							pstmt_tDBOutput_1.setBigDecimal(13, row9.baseline);

							pstmt_tDBOutput_1.setBigDecimal(14, row9.deviation);

							if (row9.rx_bytes == null) {
								pstmt_tDBOutput_1.setNull(15, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(15, row9.rx_bytes);
							}

							if (row9.tx_bytes == null) {
								pstmt_tDBOutput_1.setNull(16, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(16, row9.tx_bytes);
							}

							if (row9.rx_packets == null) {
								pstmt_tDBOutput_1.setNull(17, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(17, row9.rx_packets);
							}

							if (row9.tx_packets == null) {
								pstmt_tDBOutput_1.setNull(18, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(18, row9.tx_packets);
							}

							if (row9.rx_errors == null) {
								pstmt_tDBOutput_1.setNull(19, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(19, row9.rx_errors);
							}

							if (row9.tx_errors == null) {
								pstmt_tDBOutput_1.setNull(20, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(20, row9.tx_errors);
							}

							if (row9.rx_discards == null) {
								pstmt_tDBOutput_1.setNull(21, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(21, row9.rx_discards);
							}

							if (row9.tx_discards == null) {
								pstmt_tDBOutput_1.setNull(22, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(22, row9.tx_discards);
							}

							pstmt_tDBOutput_1.setBigDecimal(23, row9.uptime_seconds);

							pstmt_tDBOutput_1.setBigDecimal(24, row9.cpu_percent);

							pstmt_tDBOutput_1.setBigDecimal(25, row9.memory_percent);

							pstmt_tDBOutput_1.setBigDecimal(26, row9.disk_usage_percent);

							if (row9.ram_total == null) {
								pstmt_tDBOutput_1.setNull(27, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(27, row9.ram_total);
							}

							if (row9.disk_capacity == null) {
								pstmt_tDBOutput_1.setNull(28, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(28, row9.disk_capacity);
							}

							if (row9.active_sessions == null) {
								pstmt_tDBOutput_1.setNull(29, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(29, row9.active_sessions);
							}

							pstmt_tDBOutput_1.setBigDecimal(30, row9.session_setup_rate);

							pstmt_tDBOutput_1.setBigDecimal(31, row9.response_time_ms);

							pstmt_tDBOutput_1.setBigDecimal(32, row9.packet_loss_percent);

							pstmt_tDBOutput_1.setBigDecimal(33, row9.metric_value);

							if (row9.neighbor_priority == null) {
								pstmt_tDBOutput_1.setNull(34, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(34, row9.neighbor_priority);
							}

							if (row9.route_metric == null) {
								pstmt_tDBOutput_1.setNull(35, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(35, row9.route_metric);
							}

							if (row9.admin_status_code == null) {
								pstmt_tDBOutput_1.setNull(36, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setShort(36, row9.admin_status_code);
							}

							if (row9.oper_status_code == null) {
								pstmt_tDBOutput_1.setNull(37, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setShort(37, row9.oper_status_code);
							}

							if (row9.interface_type == null) {
								pstmt_tDBOutput_1.setNull(38, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(38, row9.interface_type);
							}

							if (row9.mtu == null) {
								pstmt_tDBOutput_1.setNull(39, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setInt(39, row9.mtu);
							}

							if (row9.speed_bps == null) {
								pstmt_tDBOutput_1.setNull(40, java.sql.Types.INTEGER);
							} else {
								pstmt_tDBOutput_1.setLong(40, row9.speed_bps);
							}

							pstmt_tDBOutput_1.addBatch();
							nb_line_tDBOutput_1++;

							batchSizeCounter_tDBOutput_1++;

							////////// batch execute by batch size///////
							class LimitBytesHelper_tDBOutput_1 {
								public int limitBytePart1(int counter, java.sql.PreparedStatement pstmt_tDBOutput_1)
										throws Exception {
									try {

										for (int countEach_tDBOutput_1 : pstmt_tDBOutput_1.executeBatch()) {
											if (countEach_tDBOutput_1 == -2 || countEach_tDBOutput_1 == -3) {
												break;
											}
											counter += countEach_tDBOutput_1;
										}

									} catch (java.sql.BatchUpdateException e) {
										globalMap.put("tDBOutput_1_ERROR_MESSAGE", e.getMessage());

										int countSum_tDBOutput_1 = 0;
										for (int countEach_tDBOutput_1 : e.getUpdateCounts()) {
											counter += (countEach_tDBOutput_1 < 0 ? 0 : countEach_tDBOutput_1);
										}

										System.err.println(e.getMessage());

									}
									return counter;
								}

								public int limitBytePart2(int counter, java.sql.PreparedStatement pstmt_tDBOutput_1)
										throws Exception {
									try {

										for (int countEach_tDBOutput_1 : pstmt_tDBOutput_1.executeBatch()) {
											if (countEach_tDBOutput_1 == -2 || countEach_tDBOutput_1 == -3) {
												break;
											}
											counter += countEach_tDBOutput_1;
										}

									} catch (java.sql.BatchUpdateException e) {
										globalMap.put("tDBOutput_1_ERROR_MESSAGE", e.getMessage());

										for (int countEach_tDBOutput_1 : e.getUpdateCounts()) {
											counter += (countEach_tDBOutput_1 < 0 ? 0 : countEach_tDBOutput_1);
										}

										System.err.println(e.getMessage());

									}
									return counter;
								}
							}
							if ((batchSize_tDBOutput_1 > 0)
									&& (batchSize_tDBOutput_1 <= batchSizeCounter_tDBOutput_1)) {

								insertedCount_tDBOutput_1 = new LimitBytesHelper_tDBOutput_1()
										.limitBytePart1(insertedCount_tDBOutput_1, pstmt_tDBOutput_1);
								rowsToCommitCount_tDBOutput_1 = insertedCount_tDBOutput_1;

								batchSizeCounter_tDBOutput_1 = 0;
							}

							//////////// commit every////////////

							commitCounter_tDBOutput_1++;
							if (commitEvery_tDBOutput_1 <= commitCounter_tDBOutput_1) {
								if ((batchSize_tDBOutput_1 > 0) && (batchSizeCounter_tDBOutput_1 > 0)) {

									insertedCount_tDBOutput_1 = new LimitBytesHelper_tDBOutput_1()
											.limitBytePart1(insertedCount_tDBOutput_1, pstmt_tDBOutput_1);

									batchSizeCounter_tDBOutput_1 = 0;
								}
								if (rowsToCommitCount_tDBOutput_1 != 0) {

								}
								conn_tDBOutput_1.commit();
								if (rowsToCommitCount_tDBOutput_1 != 0) {

									rowsToCommitCount_tDBOutput_1 = 0;
								}
								commitCounter_tDBOutput_1 = 0;
							}

							tos_count_tDBOutput_1++;

							/**
							 * [tDBOutput_1 main ] stop
							 */

							/**
							 * [tDBOutput_1 process_data_begin ] start
							 */

							currentComponent = "tDBOutput_1";

							/**
							 * [tDBOutput_1 process_data_begin ] stop
							 */

							/**
							 * [tDBOutput_1 process_data_end ] start
							 */

							currentComponent = "tDBOutput_1";

							/**
							 * [tDBOutput_1 process_data_end ] stop
							 */

							/**
							 * [tUnite_1 process_data_end ] start
							 */

							currentComponent = "tUnite_1";

							/**
							 * [tUnite_1 process_data_end ] stop
							 */

						} // End of branch "out1"

						/**
						 * [tMap_2 process_data_end ] start
						 */

						currentComponent = "tMap_2";

						/**
						 * [tMap_2 process_data_end ] stop
						 */

						/**
						 * [tDBInput_5 process_data_end ] start
						 */

						currentComponent = "tDBInput_5";

						/**
						 * [tDBInput_5 process_data_end ] stop
						 */

						/**
						 * [tDBInput_5 end ] start
						 */

						currentComponent = "tDBInput_5";

					}
				} finally {
					if (rs_tDBInput_5 != null) {
						rs_tDBInput_5.close();
					}
					if (stmt_tDBInput_5 != null) {
						stmt_tDBInput_5.close();
					}
					if (conn_tDBInput_5 != null && !conn_tDBInput_5.isClosed()) {

						conn_tDBInput_5.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_5_NB_LINE", nb_line_tDBInput_5);

				ok_Hash.put("tDBInput_5", true);
				end_Hash.put("tDBInput_5", System.currentTimeMillis());

				/**
				 * [tDBInput_5 end ] stop
				 */

				/**
				 * [tMap_2 end ] start
				 */

				currentComponent = "tMap_2";

// ###############################
// # Lookup hashes releasing
				if (tHash_Lookup_row6 != null) {
					tHash_Lookup_row6.endGet();
				}
				globalMap.remove("tHash_Lookup_row6");

				if (tHash_Lookup_row5_0 != null) {
					tHash_Lookup_row5_0.endGet();
				}
				globalMap.remove("tHash_Lookup_row5_0");

				if (tHash_Lookup_row7 != null) {
					tHash_Lookup_row7.endGet();
				}
				globalMap.remove("tHash_Lookup_row7");

				if (tHash_Lookup_row8 != null) {
					tHash_Lookup_row8.endGet();
				}
				globalMap.remove("tHash_Lookup_row8");

// ###############################      

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row5");
				}

				ok_Hash.put("tMap_2", true);
				end_Hash.put("tMap_2", System.currentTimeMillis());

				/**
				 * [tMap_2 end ] stop
				 */

				/**
				 * [tUnite_1 end ] start
				 */

				currentComponent = "tUnite_1";

				globalMap.put("tUnite_1_NB_LINE", nb_line_tUnite_1);
				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "fact_system", "out1");
				}

				ok_Hash.put("tUnite_1", true);
				end_Hash.put("tUnite_1", System.currentTimeMillis());

				/**
				 * [tUnite_1 end ] stop
				 */

				/**
				 * [tDBOutput_1 end ] start
				 */

				currentComponent = "tDBOutput_1";

				try {
					int countSum_tDBOutput_1 = 0;
					if (pstmt_tDBOutput_1 != null && batchSizeCounter_tDBOutput_1 > 0) {

						for (int countEach_tDBOutput_1 : pstmt_tDBOutput_1.executeBatch()) {
							if (countEach_tDBOutput_1 == -2 || countEach_tDBOutput_1 == -3) {
								break;
							}
							countSum_tDBOutput_1 += countEach_tDBOutput_1;
						}
						rowsToCommitCount_tDBOutput_1 += countSum_tDBOutput_1;

					}

					insertedCount_tDBOutput_1 += countSum_tDBOutput_1;

				} catch (java.sql.BatchUpdateException e) {
					globalMap.put("tDBOutput_1_ERROR_MESSAGE", e.getMessage());

					int countSum_tDBOutput_1 = 0;
					for (int countEach_tDBOutput_1 : e.getUpdateCounts()) {
						countSum_tDBOutput_1 += (countEach_tDBOutput_1 < 0 ? 0 : countEach_tDBOutput_1);
					}
					rowsToCommitCount_tDBOutput_1 += countSum_tDBOutput_1;

					insertedCount_tDBOutput_1 += countSum_tDBOutput_1;

					System.err.println(e.getMessage());

				}
				if (pstmt_tDBOutput_1 != null) {

					pstmt_tDBOutput_1.close();
					resourceMap.remove("pstmt_tDBOutput_1");

				}
				resourceMap.put("statementClosed_tDBOutput_1", true);
				if (rowsToCommitCount_tDBOutput_1 != 0) {

				}
				conn_tDBOutput_1.commit();
				if (rowsToCommitCount_tDBOutput_1 != 0) {

					rowsToCommitCount_tDBOutput_1 = 0;
				}
				commitCounter_tDBOutput_1 = 0;
				conn_tDBOutput_1.close();
				resourceMap.put("finish_tDBOutput_1", true);

				nb_line_deleted_tDBOutput_1 = nb_line_deleted_tDBOutput_1 + deletedCount_tDBOutput_1;
				nb_line_update_tDBOutput_1 = nb_line_update_tDBOutput_1 + updatedCount_tDBOutput_1;
				nb_line_inserted_tDBOutput_1 = nb_line_inserted_tDBOutput_1 + insertedCount_tDBOutput_1;
				nb_line_rejected_tDBOutput_1 = nb_line_rejected_tDBOutput_1 + rejectedCount_tDBOutput_1;

				globalMap.put("tDBOutput_1_NB_LINE", nb_line_tDBOutput_1);
				globalMap.put("tDBOutput_1_NB_LINE_UPDATED", nb_line_update_tDBOutput_1);
				globalMap.put("tDBOutput_1_NB_LINE_INSERTED", nb_line_inserted_tDBOutput_1);
				globalMap.put("tDBOutput_1_NB_LINE_DELETED", nb_line_deleted_tDBOutput_1);
				globalMap.put("tDBOutput_1_NB_LINE_REJECTED", nb_line_rejected_tDBOutput_1);

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row9");
				}

				ok_Hash.put("tDBOutput_1", true);
				end_Hash.put("tDBOutput_1", System.currentTimeMillis());

				/**
				 * [tDBOutput_1 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			// free memory for "tMap_1"
			globalMap.remove("tHash_Lookup_row2");

			// free memory for "tMap_1"
			globalMap.remove("tHash_Lookup_row3");

			// free memory for "tMap_1"
			globalMap.remove("tHash_Lookup_row4");

			// free memory for "tMap_2"
			globalMap.remove("tHash_Lookup_row6");

			// free memory for "tMap_2"
			globalMap.remove("tHash_Lookup_row7");

			// free memory for "tMap_2"
			globalMap.remove("tHash_Lookup_row5_0");

			// free memory for "tMap_2"
			globalMap.remove("tHash_Lookup_row8");

			try {

				/**
				 * [tDBInput_1 finally ] start
				 */

				currentComponent = "tDBInput_1";

				/**
				 * [tDBInput_1 finally ] stop
				 */

				/**
				 * [tMap_1 finally ] start
				 */

				currentComponent = "tMap_1";

				/**
				 * [tMap_1 finally ] stop
				 */

				/**
				 * [tDBInput_5 finally ] start
				 */

				currentComponent = "tDBInput_5";

				/**
				 * [tDBInput_5 finally ] stop
				 */

				/**
				 * [tMap_2 finally ] start
				 */

				currentComponent = "tMap_2";

				/**
				 * [tMap_2 finally ] stop
				 */

				/**
				 * [tUnite_1 finally ] start
				 */

				currentComponent = "tUnite_1";

				/**
				 * [tUnite_1 finally ] stop
				 */

				/**
				 * [tDBOutput_1 finally ] start
				 */

				currentComponent = "tDBOutput_1";

				try {
					if (resourceMap.get("statementClosed_tDBOutput_1") == null) {
						java.sql.PreparedStatement pstmtToClose_tDBOutput_1 = null;
						if ((pstmtToClose_tDBOutput_1 = (java.sql.PreparedStatement) resourceMap
								.remove("pstmt_tDBOutput_1")) != null) {
							pstmtToClose_tDBOutput_1.close();
						}
					}
				} finally {
					if (resourceMap.get("finish_tDBOutput_1") == null) {
						java.sql.Connection ctn_tDBOutput_1 = null;
						if ((ctn_tDBOutput_1 = (java.sql.Connection) resourceMap.get("conn_tDBOutput_1")) != null) {
							try {
								ctn_tDBOutput_1.close();
							} catch (java.sql.SQLException sqlEx_tDBOutput_1) {
								String errorMessage_tDBOutput_1 = "failed to close the connection in tDBOutput_1 :"
										+ sqlEx_tDBOutput_1.getMessage();
								System.err.println(errorMessage_tDBOutput_1);
							}
						}
					}
				}

				/**
				 * [tDBOutput_1 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_1_SUBPROCESS_STATE", 1);
	}

	public static class row2Struct implements routines.system.IPersistableComparableLookupRow<row2Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int device_key;

		public int getDevice_key() {
			return this.device_key;
		}

		public String device_name;

		public String getDevice_name() {
			return this.device_name;
		}

		public String ip_address;

		public String getIp_address() {
			return this.ip_address;
		}

		public String sys_name;

		public String getSys_name() {
			return this.sys_name;
		}

		public String sys_description;

		public String getSys_description() {
			return this.sys_description;
		}

		public String sys_object_id;

		public String getSys_object_id() {
			return this.sys_object_id;
		}

		public String location;

		public String getLocation() {
			return this.location;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + ((this.device_name == null) ? 0 : this.device_name.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row2Struct other = (row2Struct) obj;

			if (this.device_name == null) {
				if (other.device_name != null)
					return false;

			} else if (!this.device_name.equals(other.device_name))

				return false;

			return true;
		}

		public void copyDataTo(row2Struct other) {

			other.device_key = this.device_key;
			other.device_name = this.device_name;
			other.ip_address = this.ip_address;
			other.sys_name = this.sys_name;
			other.sys_description = this.sys_description;
			other.sys_object_id = this.sys_object_id;
			other.location = this.location;

		}

		public void copyKeysDataTo(row2Struct other) {

			other.device_name = this.device_name;

		}

		private String readString(ObjectInputStream dis) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				dis.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private String readString(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				unmarshaller.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, ObjectOutputStream dos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private void writeString(String str, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.device_name = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.device_name = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// String

				writeString(this.device_name, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// String

				writeString(this.device_name, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.device_key = dis.readInt();

				this.ip_address = readString(dis, ois);

				this.sys_name = readString(dis, ois);

				this.sys_description = readString(dis, ois);

				this.sys_object_id = readString(dis, ois);

				this.location = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.device_key = objectIn.readInt();

				this.ip_address = readString(dis, objectIn);

				this.sys_name = readString(dis, objectIn);

				this.sys_description = readString(dis, objectIn);

				this.sys_object_id = readString(dis, objectIn);

				this.location = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.device_key);

				writeString(this.ip_address, dos, oos);

				writeString(this.sys_name, dos, oos);

				writeString(this.sys_description, dos, oos);

				writeString(this.sys_object_id, dos, oos);

				writeString(this.location, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.device_key);

				writeString(this.ip_address, dos, objectOut);

				writeString(this.sys_name, dos, objectOut);

				writeString(this.sys_description, dos, objectOut);

				writeString(this.sys_object_id, dos, objectOut);

				writeString(this.location, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("device_key=" + String.valueOf(device_key));
			sb.append(",device_name=" + device_name);
			sb.append(",ip_address=" + ip_address);
			sb.append(",sys_name=" + sys_name);
			sb.append(",sys_description=" + sys_description);
			sb.append(",sys_object_id=" + sys_object_id);
			sb.append(",location=" + location);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row2Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.device_name, other.device_name);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_2Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_2_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row2Struct row2 = new row2Struct();

				/**
				 * [tAdvancedHash_row2 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row2", false);
				start_Hash.put("tAdvancedHash_row2", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row2";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row2");
				}

				int tos_count_tAdvancedHash_row2 = 0;

				// connection name:row2
				// source node:tDBInput_2 - inputs:() outputs:(row2,row2) | target
				// node:tAdvancedHash_row2 - inputs:(row2) outputs:()
				// linked node: tMap_1 - inputs:(row1,row2,row3,row4) outputs:(fact_system)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row2 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row2Struct> tHash_Lookup_row2 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row2Struct>getLookup(matchingModeEnum_row2);

				globalMap.put("tHash_Lookup_row2", tHash_Lookup_row2);

				/**
				 * [tAdvancedHash_row2 begin ] stop
				 */

				/**
				 * [tDBInput_2 begin ] start
				 */

				ok_Hash.put("tDBInput_2", false);
				start_Hash.put("tDBInput_2", System.currentTimeMillis());

				currentComponent = "tDBInput_2";

				int tos_count_tDBInput_2 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_2 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_2 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_2 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_2, talendToDBArray_tDBInput_2);
				int nb_line_tDBInput_2 = 0;
				java.sql.Connection conn_tDBInput_2 = null;
				String driverClass_tDBInput_2 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_2 = java.lang.Class.forName(driverClass_tDBInput_2);
				String dbUser_tDBInput_2 = "user_talend";

				final String decryptedPassword_tDBInput_2 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:iIOjFte2IUl5h3piErWF/qs7FrBZEBMSETprWbuSgfgWFIHYYztI");

				String dbPwd_tDBInput_2 = decryptedPassword_tDBInput_2;

				String port_tDBInput_2 = "";
				String dbname_tDBInput_2 = "SUPERVISION_RESEAU";
				String url_tDBInput_2 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_2)) {
					url_tDBInput_2 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_2)) {
					url_tDBInput_2 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_2 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_2 = "dbo";

				conn_tDBInput_2 = java.sql.DriverManager.getConnection(url_tDBInput_2, dbUser_tDBInput_2,
						dbPwd_tDBInput_2);

				java.sql.Statement stmt_tDBInput_2 = conn_tDBInput_2.createStatement();

				String dbquery_tDBInput_2 = "SELECT dbo.DIM_DEVICE.device_key,\n		dbo.DIM_DEVICE.device_name,\n		dbo.DIM_DEVICE.ip_address,\n		dbo.DIM_DEVICE.sys_name,"
						+ "\n		dbo.DIM_DEVICE.sys_description,\n		dbo.DIM_DEVICE.sys_object_id,\n		dbo.DIM_DEVICE.location\nFROM	dbo.DIM_DEVICE";

				globalMap.put("tDBInput_2_QUERY", dbquery_tDBInput_2);
				java.sql.ResultSet rs_tDBInput_2 = null;

				try {
					rs_tDBInput_2 = stmt_tDBInput_2.executeQuery(dbquery_tDBInput_2);
					java.sql.ResultSetMetaData rsmd_tDBInput_2 = rs_tDBInput_2.getMetaData();
					int colQtyInRs_tDBInput_2 = rsmd_tDBInput_2.getColumnCount();

					String tmpContent_tDBInput_2 = null;

					while (rs_tDBInput_2.next()) {
						nb_line_tDBInput_2++;

						if (colQtyInRs_tDBInput_2 < 1) {
							row2.device_key = 0;
						} else {

							row2.device_key = rs_tDBInput_2.getInt(1);
							if (rs_tDBInput_2.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_2 < 2) {
							row2.device_name = null;
						} else {

							tmpContent_tDBInput_2 = rs_tDBInput_2.getString(2);
							if (tmpContent_tDBInput_2 != null) {
								if (talendToDBList_tDBInput_2.contains(
										rsmd_tDBInput_2.getColumnTypeName(2).toUpperCase(java.util.Locale.ENGLISH))) {
									row2.device_name = FormatterUtils.formatUnwithE(tmpContent_tDBInput_2);
								} else {
									row2.device_name = tmpContent_tDBInput_2;
								}
							} else {
								row2.device_name = null;
							}
						}
						if (colQtyInRs_tDBInput_2 < 3) {
							row2.ip_address = null;
						} else {

							tmpContent_tDBInput_2 = rs_tDBInput_2.getString(3);
							if (tmpContent_tDBInput_2 != null) {
								if (talendToDBList_tDBInput_2.contains(
										rsmd_tDBInput_2.getColumnTypeName(3).toUpperCase(java.util.Locale.ENGLISH))) {
									row2.ip_address = FormatterUtils.formatUnwithE(tmpContent_tDBInput_2);
								} else {
									row2.ip_address = tmpContent_tDBInput_2;
								}
							} else {
								row2.ip_address = null;
							}
						}
						if (colQtyInRs_tDBInput_2 < 4) {
							row2.sys_name = null;
						} else {

							tmpContent_tDBInput_2 = rs_tDBInput_2.getString(4);
							if (tmpContent_tDBInput_2 != null) {
								if (talendToDBList_tDBInput_2.contains(
										rsmd_tDBInput_2.getColumnTypeName(4).toUpperCase(java.util.Locale.ENGLISH))) {
									row2.sys_name = FormatterUtils.formatUnwithE(tmpContent_tDBInput_2);
								} else {
									row2.sys_name = tmpContent_tDBInput_2;
								}
							} else {
								row2.sys_name = null;
							}
						}
						if (colQtyInRs_tDBInput_2 < 5) {
							row2.sys_description = null;
						} else {

							tmpContent_tDBInput_2 = rs_tDBInput_2.getString(5);
							if (tmpContent_tDBInput_2 != null) {
								if (talendToDBList_tDBInput_2.contains(
										rsmd_tDBInput_2.getColumnTypeName(5).toUpperCase(java.util.Locale.ENGLISH))) {
									row2.sys_description = FormatterUtils.formatUnwithE(tmpContent_tDBInput_2);
								} else {
									row2.sys_description = tmpContent_tDBInput_2;
								}
							} else {
								row2.sys_description = null;
							}
						}
						if (colQtyInRs_tDBInput_2 < 6) {
							row2.sys_object_id = null;
						} else {

							tmpContent_tDBInput_2 = rs_tDBInput_2.getString(6);
							if (tmpContent_tDBInput_2 != null) {
								if (talendToDBList_tDBInput_2.contains(
										rsmd_tDBInput_2.getColumnTypeName(6).toUpperCase(java.util.Locale.ENGLISH))) {
									row2.sys_object_id = FormatterUtils.formatUnwithE(tmpContent_tDBInput_2);
								} else {
									row2.sys_object_id = tmpContent_tDBInput_2;
								}
							} else {
								row2.sys_object_id = null;
							}
						}
						if (colQtyInRs_tDBInput_2 < 7) {
							row2.location = null;
						} else {

							tmpContent_tDBInput_2 = rs_tDBInput_2.getString(7);
							if (tmpContent_tDBInput_2 != null) {
								if (talendToDBList_tDBInput_2.contains(
										rsmd_tDBInput_2.getColumnTypeName(7).toUpperCase(java.util.Locale.ENGLISH))) {
									row2.location = FormatterUtils.formatUnwithE(tmpContent_tDBInput_2);
								} else {
									row2.location = tmpContent_tDBInput_2;
								}
							} else {
								row2.location = null;
							}
						}

						/**
						 * [tDBInput_2 begin ] stop
						 */

						/**
						 * [tDBInput_2 main ] start
						 */

						currentComponent = "tDBInput_2";

						tos_count_tDBInput_2++;

						/**
						 * [tDBInput_2 main ] stop
						 */

						/**
						 * [tDBInput_2 process_data_begin ] start
						 */

						currentComponent = "tDBInput_2";

						/**
						 * [tDBInput_2 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row2 main ] start
						 */

						currentComponent = "tAdvancedHash_row2";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row2"

							);
						}

						row2Struct row2_HashRow = new row2Struct();

						row2_HashRow.device_key = row2.device_key;

						row2_HashRow.device_name = row2.device_name;

						row2_HashRow.ip_address = row2.ip_address;

						row2_HashRow.sys_name = row2.sys_name;

						row2_HashRow.sys_description = row2.sys_description;

						row2_HashRow.sys_object_id = row2.sys_object_id;

						row2_HashRow.location = row2.location;

						tHash_Lookup_row2.put(row2_HashRow);

						tos_count_tAdvancedHash_row2++;

						/**
						 * [tAdvancedHash_row2 main ] stop
						 */

						/**
						 * [tAdvancedHash_row2 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row2";

						/**
						 * [tAdvancedHash_row2 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row2 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row2";

						/**
						 * [tAdvancedHash_row2 process_data_end ] stop
						 */

						/**
						 * [tDBInput_2 process_data_end ] start
						 */

						currentComponent = "tDBInput_2";

						/**
						 * [tDBInput_2 process_data_end ] stop
						 */

						/**
						 * [tDBInput_2 end ] start
						 */

						currentComponent = "tDBInput_2";

					}
				} finally {
					if (rs_tDBInput_2 != null) {
						rs_tDBInput_2.close();
					}
					if (stmt_tDBInput_2 != null) {
						stmt_tDBInput_2.close();
					}
					if (conn_tDBInput_2 != null && !conn_tDBInput_2.isClosed()) {

						conn_tDBInput_2.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_2_NB_LINE", nb_line_tDBInput_2);

				ok_Hash.put("tDBInput_2", true);
				end_Hash.put("tDBInput_2", System.currentTimeMillis());

				/**
				 * [tDBInput_2 end ] stop
				 */

				/**
				 * [tAdvancedHash_row2 end ] start
				 */

				currentComponent = "tAdvancedHash_row2";

				tHash_Lookup_row2.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row2");
				}

				ok_Hash.put("tAdvancedHash_row2", true);
				end_Hash.put("tAdvancedHash_row2", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row2 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_2 finally ] start
				 */

				currentComponent = "tDBInput_2";

				/**
				 * [tDBInput_2 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row2 finally ] start
				 */

				currentComponent = "tAdvancedHash_row2";

				/**
				 * [tAdvancedHash_row2 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_2_SUBPROCESS_STATE", 1);
	}

	public static class row3Struct implements routines.system.IPersistableComparableLookupRow<row3Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int date_key;

		public int getDate_key() {
			return this.date_key;
		}

		public java.util.Date full_date;

		public java.util.Date getFull_date() {
			return this.full_date;
		}

		public int jour;

		public int getJour() {
			return this.jour;
		}

		public int mois;

		public int getMois() {
			return this.mois;
		}

		public String nom_mois;

		public String getNom_mois() {
			return this.nom_mois;
		}

		public int trimestre;

		public int getTrimestre() {
			return this.trimestre;
		}

		public int annee;

		public int getAnnee() {
			return this.annee;
		}

		public String jour_semaine;

		public String getJour_semaine() {
			return this.jour_semaine;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + ((this.full_date == null) ? 0 : this.full_date.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row3Struct other = (row3Struct) obj;

			if (this.full_date == null) {
				if (other.full_date != null)
					return false;

			} else if (!this.full_date.equals(other.full_date))

				return false;

			return true;
		}

		public void copyDataTo(row3Struct other) {

			other.date_key = this.date_key;
			other.full_date = this.full_date;
			other.jour = this.jour;
			other.mois = this.mois;
			other.nom_mois = this.nom_mois;
			other.trimestre = this.trimestre;
			other.annee = this.annee;
			other.jour_semaine = this.jour_semaine;

		}

		public void copyKeysDataTo(row3Struct other) {

			other.full_date = this.full_date;

		}

		private java.util.Date readDate(ObjectInputStream dis) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(dis.readLong());
			}
			return dateReturn;
		}

		private java.util.Date readDate(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(unmarshaller.readLong());
			}
			return dateReturn;
		}

		private void writeDate(java.util.Date date1, ObjectOutputStream dos) throws IOException {
			if (date1 == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeLong(date1.getTime());
			}
		}

		private void writeDate(java.util.Date date1, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (date1 == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeLong(date1.getTime());
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.full_date = readDate(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.full_date = readDate(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// java.util.Date

				writeDate(this.full_date, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// java.util.Date

				writeDate(this.full_date, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.date_key = dis.readInt();

				this.jour = dis.readInt();

				this.mois = dis.readInt();

				this.nom_mois = readString(dis, ois);

				this.trimestre = dis.readInt();

				this.annee = dis.readInt();

				this.jour_semaine = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.date_key = objectIn.readInt();

				this.jour = objectIn.readInt();

				this.mois = objectIn.readInt();

				this.nom_mois = readString(dis, objectIn);

				this.trimestre = objectIn.readInt();

				this.annee = objectIn.readInt();

				this.jour_semaine = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.date_key);

				dos.writeInt(this.jour);

				dos.writeInt(this.mois);

				writeString(this.nom_mois, dos, oos);

				dos.writeInt(this.trimestre);

				dos.writeInt(this.annee);

				writeString(this.jour_semaine, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.date_key);

				objectOut.writeInt(this.jour);

				objectOut.writeInt(this.mois);

				writeString(this.nom_mois, dos, objectOut);

				objectOut.writeInt(this.trimestre);

				objectOut.writeInt(this.annee);

				writeString(this.jour_semaine, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("date_key=" + String.valueOf(date_key));
			sb.append(",full_date=" + String.valueOf(full_date));
			sb.append(",jour=" + String.valueOf(jour));
			sb.append(",mois=" + String.valueOf(mois));
			sb.append(",nom_mois=" + nom_mois);
			sb.append(",trimestre=" + String.valueOf(trimestre));
			sb.append(",annee=" + String.valueOf(annee));
			sb.append(",jour_semaine=" + jour_semaine);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row3Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.full_date, other.full_date);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_3Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_3_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row3Struct row3 = new row3Struct();

				/**
				 * [tAdvancedHash_row3 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row3", false);
				start_Hash.put("tAdvancedHash_row3", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row3";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row3");
				}

				int tos_count_tAdvancedHash_row3 = 0;

				// connection name:row3
				// source node:tDBInput_3 - inputs:() outputs:(row3,row3) | target
				// node:tAdvancedHash_row3 - inputs:(row3) outputs:()
				// linked node: tMap_1 - inputs:(row1,row2,row3,row4) outputs:(fact_system)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row3 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row3Struct> tHash_Lookup_row3 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row3Struct>getLookup(matchingModeEnum_row3);

				globalMap.put("tHash_Lookup_row3", tHash_Lookup_row3);

				/**
				 * [tAdvancedHash_row3 begin ] stop
				 */

				/**
				 * [tDBInput_3 begin ] start
				 */

				ok_Hash.put("tDBInput_3", false);
				start_Hash.put("tDBInput_3", System.currentTimeMillis());

				currentComponent = "tDBInput_3";

				int tos_count_tDBInput_3 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_3 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_3 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_3 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_3, talendToDBArray_tDBInput_3);
				int nb_line_tDBInput_3 = 0;
				java.sql.Connection conn_tDBInput_3 = null;
				String driverClass_tDBInput_3 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_3 = java.lang.Class.forName(driverClass_tDBInput_3);
				String dbUser_tDBInput_3 = "user_talend";

				final String decryptedPassword_tDBInput_3 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:efkga4kV7oyLRsVxPUP9J5sroRTNO/clsp6qN6g68XZNWRZHndqN");

				String dbPwd_tDBInput_3 = decryptedPassword_tDBInput_3;

				String port_tDBInput_3 = "";
				String dbname_tDBInput_3 = "SUPERVISION_RESEAU";
				String url_tDBInput_3 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_3)) {
					url_tDBInput_3 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_3)) {
					url_tDBInput_3 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_3 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_3 = "dbo";

				conn_tDBInput_3 = java.sql.DriverManager.getConnection(url_tDBInput_3, dbUser_tDBInput_3,
						dbPwd_tDBInput_3);

				java.sql.Statement stmt_tDBInput_3 = conn_tDBInput_3.createStatement();

				String dbquery_tDBInput_3 = "SELECT dbo.DIM_DATE.date_key,\n		dbo.DIM_DATE.full_date,\n		dbo.DIM_DATE.jour,\n		dbo.DIM_DATE.mois,\n		dbo.DIM_DATE.nom_mo"
						+ "is,\n		dbo.DIM_DATE.trimestre,\n		dbo.DIM_DATE.annee,\n		dbo.DIM_DATE.jour_semaine\nFROM	dbo.DIM_DATE";

				globalMap.put("tDBInput_3_QUERY", dbquery_tDBInput_3);
				java.sql.ResultSet rs_tDBInput_3 = null;

				try {
					rs_tDBInput_3 = stmt_tDBInput_3.executeQuery(dbquery_tDBInput_3);
					java.sql.ResultSetMetaData rsmd_tDBInput_3 = rs_tDBInput_3.getMetaData();
					int colQtyInRs_tDBInput_3 = rsmd_tDBInput_3.getColumnCount();

					String tmpContent_tDBInput_3 = null;

					while (rs_tDBInput_3.next()) {
						nb_line_tDBInput_3++;

						if (colQtyInRs_tDBInput_3 < 1) {
							row3.date_key = 0;
						} else {

							row3.date_key = rs_tDBInput_3.getInt(1);
							if (rs_tDBInput_3.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_3 < 2) {
							row3.full_date = null;
						} else {

							row3.full_date = mssqlGTU_tDBInput_3.getDate(rsmd_tDBInput_3, rs_tDBInput_3, 2);

						}
						if (colQtyInRs_tDBInput_3 < 3) {
							row3.jour = 0;
						} else {

							row3.jour = rs_tDBInput_3.getInt(3);
							if (rs_tDBInput_3.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_3 < 4) {
							row3.mois = 0;
						} else {

							row3.mois = rs_tDBInput_3.getInt(4);
							if (rs_tDBInput_3.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_3 < 5) {
							row3.nom_mois = null;
						} else {

							tmpContent_tDBInput_3 = rs_tDBInput_3.getString(5);
							if (tmpContent_tDBInput_3 != null) {
								if (talendToDBList_tDBInput_3.contains(
										rsmd_tDBInput_3.getColumnTypeName(5).toUpperCase(java.util.Locale.ENGLISH))) {
									row3.nom_mois = FormatterUtils.formatUnwithE(tmpContent_tDBInput_3);
								} else {
									row3.nom_mois = tmpContent_tDBInput_3;
								}
							} else {
								row3.nom_mois = null;
							}
						}
						if (colQtyInRs_tDBInput_3 < 6) {
							row3.trimestre = 0;
						} else {

							row3.trimestre = rs_tDBInput_3.getInt(6);
							if (rs_tDBInput_3.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_3 < 7) {
							row3.annee = 0;
						} else {

							row3.annee = rs_tDBInput_3.getInt(7);
							if (rs_tDBInput_3.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_3 < 8) {
							row3.jour_semaine = null;
						} else {

							tmpContent_tDBInput_3 = rs_tDBInput_3.getString(8);
							if (tmpContent_tDBInput_3 != null) {
								if (talendToDBList_tDBInput_3.contains(
										rsmd_tDBInput_3.getColumnTypeName(8).toUpperCase(java.util.Locale.ENGLISH))) {
									row3.jour_semaine = FormatterUtils.formatUnwithE(tmpContent_tDBInput_3);
								} else {
									row3.jour_semaine = tmpContent_tDBInput_3;
								}
							} else {
								row3.jour_semaine = null;
							}
						}

						/**
						 * [tDBInput_3 begin ] stop
						 */

						/**
						 * [tDBInput_3 main ] start
						 */

						currentComponent = "tDBInput_3";

						tos_count_tDBInput_3++;

						/**
						 * [tDBInput_3 main ] stop
						 */

						/**
						 * [tDBInput_3 process_data_begin ] start
						 */

						currentComponent = "tDBInput_3";

						/**
						 * [tDBInput_3 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row3 main ] start
						 */

						currentComponent = "tAdvancedHash_row3";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row3"

							);
						}

						row3Struct row3_HashRow = new row3Struct();

						row3_HashRow.date_key = row3.date_key;

						row3_HashRow.full_date = row3.full_date;

						row3_HashRow.jour = row3.jour;

						row3_HashRow.mois = row3.mois;

						row3_HashRow.nom_mois = row3.nom_mois;

						row3_HashRow.trimestre = row3.trimestre;

						row3_HashRow.annee = row3.annee;

						row3_HashRow.jour_semaine = row3.jour_semaine;

						tHash_Lookup_row3.put(row3_HashRow);

						tos_count_tAdvancedHash_row3++;

						/**
						 * [tAdvancedHash_row3 main ] stop
						 */

						/**
						 * [tAdvancedHash_row3 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row3";

						/**
						 * [tAdvancedHash_row3 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row3 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row3";

						/**
						 * [tAdvancedHash_row3 process_data_end ] stop
						 */

						/**
						 * [tDBInput_3 process_data_end ] start
						 */

						currentComponent = "tDBInput_3";

						/**
						 * [tDBInput_3 process_data_end ] stop
						 */

						/**
						 * [tDBInput_3 end ] start
						 */

						currentComponent = "tDBInput_3";

					}
				} finally {
					if (rs_tDBInput_3 != null) {
						rs_tDBInput_3.close();
					}
					if (stmt_tDBInput_3 != null) {
						stmt_tDBInput_3.close();
					}
					if (conn_tDBInput_3 != null && !conn_tDBInput_3.isClosed()) {

						conn_tDBInput_3.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_3_NB_LINE", nb_line_tDBInput_3);

				ok_Hash.put("tDBInput_3", true);
				end_Hash.put("tDBInput_3", System.currentTimeMillis());

				/**
				 * [tDBInput_3 end ] stop
				 */

				/**
				 * [tAdvancedHash_row3 end ] start
				 */

				currentComponent = "tAdvancedHash_row3";

				tHash_Lookup_row3.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row3");
				}

				ok_Hash.put("tAdvancedHash_row3", true);
				end_Hash.put("tAdvancedHash_row3", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row3 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_3 finally ] start
				 */

				currentComponent = "tDBInput_3";

				/**
				 * [tDBInput_3 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row3 finally ] start
				 */

				currentComponent = "tAdvancedHash_row3";

				/**
				 * [tAdvancedHash_row3 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_3_SUBPROCESS_STATE", 1);
	}

	public static class row4Struct implements routines.system.IPersistableComparableLookupRow<row4Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int time_key;

		public int getTime_key() {
			return this.time_key;
		}

		public java.util.Date full_time;

		public java.util.Date getFull_time() {
			return this.full_time;
		}

		public int heure;

		public int getHeure() {
			return this.heure;
		}

		public int minute;

		public int getMinute() {
			return this.minute;
		}

		public int seconde;

		public int getSeconde() {
			return this.seconde;
		}

		public String periode;

		public String getPeriode() {
			return this.periode;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + (int) this.heure;

				result = prime * result + (int) this.minute;

				result = prime * result + (int) this.seconde;

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row4Struct other = (row4Struct) obj;

			if (this.heure != other.heure)
				return false;

			if (this.minute != other.minute)
				return false;

			if (this.seconde != other.seconde)
				return false;

			return true;
		}

		public void copyDataTo(row4Struct other) {

			other.time_key = this.time_key;
			other.full_time = this.full_time;
			other.heure = this.heure;
			other.minute = this.minute;
			other.seconde = this.seconde;
			other.periode = this.periode;

		}

		public void copyKeysDataTo(row4Struct other) {

			other.heure = this.heure;
			other.minute = this.minute;
			other.seconde = this.seconde;

		}

		private java.util.Date readDate(DataInputStream dis, ObjectInputStream ois) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(dis.readLong());
			}
			return dateReturn;
		}

		private java.util.Date readDate(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(unmarshaller.readLong());
			}
			return dateReturn;
		}

		private void writeDate(java.util.Date date1, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (date1 == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeLong(date1.getTime());
			}
		}

		private void writeDate(java.util.Date date1, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (date1 == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeLong(date1.getTime());
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.heure = dis.readInt();

					this.minute = dis.readInt();

					this.seconde = dis.readInt();

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.heure = dis.readInt();

					this.minute = dis.readInt();

					this.seconde = dis.readInt();

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// int

				dos.writeInt(this.heure);

				// int

				dos.writeInt(this.minute);

				// int

				dos.writeInt(this.seconde);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// int

				dos.writeInt(this.heure);

				// int

				dos.writeInt(this.minute);

				// int

				dos.writeInt(this.seconde);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.time_key = dis.readInt();

				this.full_time = readDate(dis, ois);

				this.periode = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.time_key = objectIn.readInt();

				this.full_time = readDate(dis, objectIn);

				this.periode = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.time_key);

				writeDate(this.full_time, dos, oos);

				writeString(this.periode, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.time_key);

				writeDate(this.full_time, dos, objectOut);

				writeString(this.periode, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("time_key=" + String.valueOf(time_key));
			sb.append(",full_time=" + String.valueOf(full_time));
			sb.append(",heure=" + String.valueOf(heure));
			sb.append(",minute=" + String.valueOf(minute));
			sb.append(",seconde=" + String.valueOf(seconde));
			sb.append(",periode=" + periode);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row4Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.heure, other.heure);
			if (returnValue != 0) {
				return returnValue;
			}

			returnValue = checkNullsAndCompare(this.minute, other.minute);
			if (returnValue != 0) {
				return returnValue;
			}

			returnValue = checkNullsAndCompare(this.seconde, other.seconde);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_4Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_4_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row4Struct row4 = new row4Struct();

				/**
				 * [tAdvancedHash_row4 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row4", false);
				start_Hash.put("tAdvancedHash_row4", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row4";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row4");
				}

				int tos_count_tAdvancedHash_row4 = 0;

				// connection name:row4
				// source node:tDBInput_4 - inputs:() outputs:(row4,row4) | target
				// node:tAdvancedHash_row4 - inputs:(row4) outputs:()
				// linked node: tMap_1 - inputs:(row1,row2,row3,row4) outputs:(fact_system)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row4 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row4Struct> tHash_Lookup_row4 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row4Struct>getLookup(matchingModeEnum_row4);

				globalMap.put("tHash_Lookup_row4", tHash_Lookup_row4);

				/**
				 * [tAdvancedHash_row4 begin ] stop
				 */

				/**
				 * [tDBInput_4 begin ] start
				 */

				ok_Hash.put("tDBInput_4", false);
				start_Hash.put("tDBInput_4", System.currentTimeMillis());

				currentComponent = "tDBInput_4";

				int tos_count_tDBInput_4 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_4 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_4 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_4 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_4, talendToDBArray_tDBInput_4);
				int nb_line_tDBInput_4 = 0;
				java.sql.Connection conn_tDBInput_4 = null;
				String driverClass_tDBInput_4 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_4 = java.lang.Class.forName(driverClass_tDBInput_4);
				String dbUser_tDBInput_4 = "user_talend";

				final String decryptedPassword_tDBInput_4 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:CESURYIkMLV8o/KtBQ9B8D2tmUpuL1BwqF8Ld1rPIaHNZ5GtgoZY");

				String dbPwd_tDBInput_4 = decryptedPassword_tDBInput_4;

				String port_tDBInput_4 = "";
				String dbname_tDBInput_4 = "SUPERVISION_RESEAU";
				String url_tDBInput_4 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_4)) {
					url_tDBInput_4 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_4)) {
					url_tDBInput_4 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_4 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_4 = "dbo";

				conn_tDBInput_4 = java.sql.DriverManager.getConnection(url_tDBInput_4, dbUser_tDBInput_4,
						dbPwd_tDBInput_4);

				java.sql.Statement stmt_tDBInput_4 = conn_tDBInput_4.createStatement();

				String dbquery_tDBInput_4 = "SELECT dbo.DIM_TIME.time_key,\n		dbo.DIM_TIME.full_time,\n		dbo.DIM_TIME.heure,\n		dbo.DIM_TIME.minute,\n		dbo.DIM_TIME.sec"
						+ "onde,\n		dbo.DIM_TIME.periode\nFROM	dbo.DIM_TIME";

				globalMap.put("tDBInput_4_QUERY", dbquery_tDBInput_4);
				java.sql.ResultSet rs_tDBInput_4 = null;

				try {
					rs_tDBInput_4 = stmt_tDBInput_4.executeQuery(dbquery_tDBInput_4);
					java.sql.ResultSetMetaData rsmd_tDBInput_4 = rs_tDBInput_4.getMetaData();
					int colQtyInRs_tDBInput_4 = rsmd_tDBInput_4.getColumnCount();

					String tmpContent_tDBInput_4 = null;

					while (rs_tDBInput_4.next()) {
						nb_line_tDBInput_4++;

						if (colQtyInRs_tDBInput_4 < 1) {
							row4.time_key = 0;
						} else {

							row4.time_key = rs_tDBInput_4.getInt(1);
							if (rs_tDBInput_4.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_4 < 2) {
							row4.full_time = null;
						} else {

							row4.full_time = mssqlGTU_tDBInput_4.getDate(rsmd_tDBInput_4, rs_tDBInput_4, 2);

						}
						if (colQtyInRs_tDBInput_4 < 3) {
							row4.heure = 0;
						} else {

							row4.heure = rs_tDBInput_4.getInt(3);
							if (rs_tDBInput_4.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_4 < 4) {
							row4.minute = 0;
						} else {

							row4.minute = rs_tDBInput_4.getInt(4);
							if (rs_tDBInput_4.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_4 < 5) {
							row4.seconde = 0;
						} else {

							row4.seconde = rs_tDBInput_4.getInt(5);
							if (rs_tDBInput_4.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_4 < 6) {
							row4.periode = null;
						} else {

							tmpContent_tDBInput_4 = rs_tDBInput_4.getString(6);
							if (tmpContent_tDBInput_4 != null) {
								if (talendToDBList_tDBInput_4.contains(
										rsmd_tDBInput_4.getColumnTypeName(6).toUpperCase(java.util.Locale.ENGLISH))) {
									row4.periode = FormatterUtils.formatUnwithE(tmpContent_tDBInput_4);
								} else {
									row4.periode = tmpContent_tDBInput_4;
								}
							} else {
								row4.periode = null;
							}
						}

						/**
						 * [tDBInput_4 begin ] stop
						 */

						/**
						 * [tDBInput_4 main ] start
						 */

						currentComponent = "tDBInput_4";

						tos_count_tDBInput_4++;

						/**
						 * [tDBInput_4 main ] stop
						 */

						/**
						 * [tDBInput_4 process_data_begin ] start
						 */

						currentComponent = "tDBInput_4";

						/**
						 * [tDBInput_4 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row4 main ] start
						 */

						currentComponent = "tAdvancedHash_row4";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row4"

							);
						}

						row4Struct row4_HashRow = new row4Struct();

						row4_HashRow.time_key = row4.time_key;

						row4_HashRow.full_time = row4.full_time;

						row4_HashRow.heure = row4.heure;

						row4_HashRow.minute = row4.minute;

						row4_HashRow.seconde = row4.seconde;

						row4_HashRow.periode = row4.periode;

						tHash_Lookup_row4.put(row4_HashRow);

						tos_count_tAdvancedHash_row4++;

						/**
						 * [tAdvancedHash_row4 main ] stop
						 */

						/**
						 * [tAdvancedHash_row4 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row4";

						/**
						 * [tAdvancedHash_row4 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row4 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row4";

						/**
						 * [tAdvancedHash_row4 process_data_end ] stop
						 */

						/**
						 * [tDBInput_4 process_data_end ] start
						 */

						currentComponent = "tDBInput_4";

						/**
						 * [tDBInput_4 process_data_end ] stop
						 */

						/**
						 * [tDBInput_4 end ] start
						 */

						currentComponent = "tDBInput_4";

					}
				} finally {
					if (rs_tDBInput_4 != null) {
						rs_tDBInput_4.close();
					}
					if (stmt_tDBInput_4 != null) {
						stmt_tDBInput_4.close();
					}
					if (conn_tDBInput_4 != null && !conn_tDBInput_4.isClosed()) {

						conn_tDBInput_4.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_4_NB_LINE", nb_line_tDBInput_4);

				ok_Hash.put("tDBInput_4", true);
				end_Hash.put("tDBInput_4", System.currentTimeMillis());

				/**
				 * [tDBInput_4 end ] stop
				 */

				/**
				 * [tAdvancedHash_row4 end ] start
				 */

				currentComponent = "tAdvancedHash_row4";

				tHash_Lookup_row4.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row4");
				}

				ok_Hash.put("tAdvancedHash_row4", true);
				end_Hash.put("tAdvancedHash_row4", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row4 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_4 finally ] start
				 */

				currentComponent = "tDBInput_4";

				/**
				 * [tDBInput_4 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row4 finally ] start
				 */

				currentComponent = "tAdvancedHash_row4";

				/**
				 * [tAdvancedHash_row4 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_4_SUBPROCESS_STATE", 1);
	}

	public static class row6Struct implements routines.system.IPersistableComparableLookupRow<row6Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int device_key;

		public int getDevice_key() {
			return this.device_key;
		}

		public String device_name;

		public String getDevice_name() {
			return this.device_name;
		}

		public String ip_address;

		public String getIp_address() {
			return this.ip_address;
		}

		public String sys_name;

		public String getSys_name() {
			return this.sys_name;
		}

		public String sys_description;

		public String getSys_description() {
			return this.sys_description;
		}

		public String sys_object_id;

		public String getSys_object_id() {
			return this.sys_object_id;
		}

		public String location;

		public String getLocation() {
			return this.location;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + ((this.device_name == null) ? 0 : this.device_name.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row6Struct other = (row6Struct) obj;

			if (this.device_name == null) {
				if (other.device_name != null)
					return false;

			} else if (!this.device_name.equals(other.device_name))

				return false;

			return true;
		}

		public void copyDataTo(row6Struct other) {

			other.device_key = this.device_key;
			other.device_name = this.device_name;
			other.ip_address = this.ip_address;
			other.sys_name = this.sys_name;
			other.sys_description = this.sys_description;
			other.sys_object_id = this.sys_object_id;
			other.location = this.location;

		}

		public void copyKeysDataTo(row6Struct other) {

			other.device_name = this.device_name;

		}

		private String readString(ObjectInputStream dis) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				dis.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private String readString(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				unmarshaller.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, ObjectOutputStream dos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private void writeString(String str, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.device_name = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.device_name = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// String

				writeString(this.device_name, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// String

				writeString(this.device_name, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.device_key = dis.readInt();

				this.ip_address = readString(dis, ois);

				this.sys_name = readString(dis, ois);

				this.sys_description = readString(dis, ois);

				this.sys_object_id = readString(dis, ois);

				this.location = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.device_key = objectIn.readInt();

				this.ip_address = readString(dis, objectIn);

				this.sys_name = readString(dis, objectIn);

				this.sys_description = readString(dis, objectIn);

				this.sys_object_id = readString(dis, objectIn);

				this.location = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.device_key);

				writeString(this.ip_address, dos, oos);

				writeString(this.sys_name, dos, oos);

				writeString(this.sys_description, dos, oos);

				writeString(this.sys_object_id, dos, oos);

				writeString(this.location, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.device_key);

				writeString(this.ip_address, dos, objectOut);

				writeString(this.sys_name, dos, objectOut);

				writeString(this.sys_description, dos, objectOut);

				writeString(this.sys_object_id, dos, objectOut);

				writeString(this.location, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("device_key=" + String.valueOf(device_key));
			sb.append(",device_name=" + device_name);
			sb.append(",ip_address=" + ip_address);
			sb.append(",sys_name=" + sys_name);
			sb.append(",sys_description=" + sys_description);
			sb.append(",sys_object_id=" + sys_object_id);
			sb.append(",location=" + location);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row6Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.device_name, other.device_name);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_6Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_6_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row6Struct row6 = new row6Struct();

				/**
				 * [tAdvancedHash_row6 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row6", false);
				start_Hash.put("tAdvancedHash_row6", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row6";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row6");
				}

				int tos_count_tAdvancedHash_row6 = 0;

				// connection name:row6
				// source node:tDBInput_6 - inputs:() outputs:(row6,row6) | target
				// node:tAdvancedHash_row6 - inputs:(row6) outputs:()
				// linked node: tMap_2 - inputs:(row5,row6,row7,row5_0,row8) outputs:(out1)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row6 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row6Struct> tHash_Lookup_row6 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row6Struct>getLookup(matchingModeEnum_row6);

				globalMap.put("tHash_Lookup_row6", tHash_Lookup_row6);

				/**
				 * [tAdvancedHash_row6 begin ] stop
				 */

				/**
				 * [tDBInput_6 begin ] start
				 */

				ok_Hash.put("tDBInput_6", false);
				start_Hash.put("tDBInput_6", System.currentTimeMillis());

				currentComponent = "tDBInput_6";

				int tos_count_tDBInput_6 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_6 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_6 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_6 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_6, talendToDBArray_tDBInput_6);
				int nb_line_tDBInput_6 = 0;
				java.sql.Connection conn_tDBInput_6 = null;
				String driverClass_tDBInput_6 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_6 = java.lang.Class.forName(driverClass_tDBInput_6);
				String dbUser_tDBInput_6 = "user_talend";

				final String decryptedPassword_tDBInput_6 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:IY9dPxT7apNxQXZjSLSSZx2GZ3z19+4gvtZ9SrUVdLOmqPZnmxVF");

				String dbPwd_tDBInput_6 = decryptedPassword_tDBInput_6;

				String port_tDBInput_6 = "";
				String dbname_tDBInput_6 = "SUPERVISION_RESEAU";
				String url_tDBInput_6 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_6)) {
					url_tDBInput_6 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_6)) {
					url_tDBInput_6 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_6 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_6 = "dbo";

				conn_tDBInput_6 = java.sql.DriverManager.getConnection(url_tDBInput_6, dbUser_tDBInput_6,
						dbPwd_tDBInput_6);

				java.sql.Statement stmt_tDBInput_6 = conn_tDBInput_6.createStatement();

				String dbquery_tDBInput_6 = "SELECT dbo.DIM_DEVICE.device_key,\n		dbo.DIM_DEVICE.device_name,\n		dbo.DIM_DEVICE.ip_address,\n		dbo.DIM_DEVICE.sys_name,"
						+ "\n		dbo.DIM_DEVICE.sys_description,\n		dbo.DIM_DEVICE.sys_object_id,\n		dbo.DIM_DEVICE.location\nFROM	dbo.DIM_DEVICE";

				globalMap.put("tDBInput_6_QUERY", dbquery_tDBInput_6);
				java.sql.ResultSet rs_tDBInput_6 = null;

				try {
					rs_tDBInput_6 = stmt_tDBInput_6.executeQuery(dbquery_tDBInput_6);
					java.sql.ResultSetMetaData rsmd_tDBInput_6 = rs_tDBInput_6.getMetaData();
					int colQtyInRs_tDBInput_6 = rsmd_tDBInput_6.getColumnCount();

					String tmpContent_tDBInput_6 = null;

					while (rs_tDBInput_6.next()) {
						nb_line_tDBInput_6++;

						if (colQtyInRs_tDBInput_6 < 1) {
							row6.device_key = 0;
						} else {

							row6.device_key = rs_tDBInput_6.getInt(1);
							if (rs_tDBInput_6.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_6 < 2) {
							row6.device_name = null;
						} else {

							tmpContent_tDBInput_6 = rs_tDBInput_6.getString(2);
							if (tmpContent_tDBInput_6 != null) {
								if (talendToDBList_tDBInput_6.contains(
										rsmd_tDBInput_6.getColumnTypeName(2).toUpperCase(java.util.Locale.ENGLISH))) {
									row6.device_name = FormatterUtils.formatUnwithE(tmpContent_tDBInput_6);
								} else {
									row6.device_name = tmpContent_tDBInput_6;
								}
							} else {
								row6.device_name = null;
							}
						}
						if (colQtyInRs_tDBInput_6 < 3) {
							row6.ip_address = null;
						} else {

							tmpContent_tDBInput_6 = rs_tDBInput_6.getString(3);
							if (tmpContent_tDBInput_6 != null) {
								if (talendToDBList_tDBInput_6.contains(
										rsmd_tDBInput_6.getColumnTypeName(3).toUpperCase(java.util.Locale.ENGLISH))) {
									row6.ip_address = FormatterUtils.formatUnwithE(tmpContent_tDBInput_6);
								} else {
									row6.ip_address = tmpContent_tDBInput_6;
								}
							} else {
								row6.ip_address = null;
							}
						}
						if (colQtyInRs_tDBInput_6 < 4) {
							row6.sys_name = null;
						} else {

							tmpContent_tDBInput_6 = rs_tDBInput_6.getString(4);
							if (tmpContent_tDBInput_6 != null) {
								if (talendToDBList_tDBInput_6.contains(
										rsmd_tDBInput_6.getColumnTypeName(4).toUpperCase(java.util.Locale.ENGLISH))) {
									row6.sys_name = FormatterUtils.formatUnwithE(tmpContent_tDBInput_6);
								} else {
									row6.sys_name = tmpContent_tDBInput_6;
								}
							} else {
								row6.sys_name = null;
							}
						}
						if (colQtyInRs_tDBInput_6 < 5) {
							row6.sys_description = null;
						} else {

							tmpContent_tDBInput_6 = rs_tDBInput_6.getString(5);
							if (tmpContent_tDBInput_6 != null) {
								if (talendToDBList_tDBInput_6.contains(
										rsmd_tDBInput_6.getColumnTypeName(5).toUpperCase(java.util.Locale.ENGLISH))) {
									row6.sys_description = FormatterUtils.formatUnwithE(tmpContent_tDBInput_6);
								} else {
									row6.sys_description = tmpContent_tDBInput_6;
								}
							} else {
								row6.sys_description = null;
							}
						}
						if (colQtyInRs_tDBInput_6 < 6) {
							row6.sys_object_id = null;
						} else {

							tmpContent_tDBInput_6 = rs_tDBInput_6.getString(6);
							if (tmpContent_tDBInput_6 != null) {
								if (talendToDBList_tDBInput_6.contains(
										rsmd_tDBInput_6.getColumnTypeName(6).toUpperCase(java.util.Locale.ENGLISH))) {
									row6.sys_object_id = FormatterUtils.formatUnwithE(tmpContent_tDBInput_6);
								} else {
									row6.sys_object_id = tmpContent_tDBInput_6;
								}
							} else {
								row6.sys_object_id = null;
							}
						}
						if (colQtyInRs_tDBInput_6 < 7) {
							row6.location = null;
						} else {

							tmpContent_tDBInput_6 = rs_tDBInput_6.getString(7);
							if (tmpContent_tDBInput_6 != null) {
								if (talendToDBList_tDBInput_6.contains(
										rsmd_tDBInput_6.getColumnTypeName(7).toUpperCase(java.util.Locale.ENGLISH))) {
									row6.location = FormatterUtils.formatUnwithE(tmpContent_tDBInput_6);
								} else {
									row6.location = tmpContent_tDBInput_6;
								}
							} else {
								row6.location = null;
							}
						}

						/**
						 * [tDBInput_6 begin ] stop
						 */

						/**
						 * [tDBInput_6 main ] start
						 */

						currentComponent = "tDBInput_6";

						tos_count_tDBInput_6++;

						/**
						 * [tDBInput_6 main ] stop
						 */

						/**
						 * [tDBInput_6 process_data_begin ] start
						 */

						currentComponent = "tDBInput_6";

						/**
						 * [tDBInput_6 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row6 main ] start
						 */

						currentComponent = "tAdvancedHash_row6";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row6"

							);
						}

						row6Struct row6_HashRow = new row6Struct();

						row6_HashRow.device_key = row6.device_key;

						row6_HashRow.device_name = row6.device_name;

						row6_HashRow.ip_address = row6.ip_address;

						row6_HashRow.sys_name = row6.sys_name;

						row6_HashRow.sys_description = row6.sys_description;

						row6_HashRow.sys_object_id = row6.sys_object_id;

						row6_HashRow.location = row6.location;

						tHash_Lookup_row6.put(row6_HashRow);

						tos_count_tAdvancedHash_row6++;

						/**
						 * [tAdvancedHash_row6 main ] stop
						 */

						/**
						 * [tAdvancedHash_row6 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row6";

						/**
						 * [tAdvancedHash_row6 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row6 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row6";

						/**
						 * [tAdvancedHash_row6 process_data_end ] stop
						 */

						/**
						 * [tDBInput_6 process_data_end ] start
						 */

						currentComponent = "tDBInput_6";

						/**
						 * [tDBInput_6 process_data_end ] stop
						 */

						/**
						 * [tDBInput_6 end ] start
						 */

						currentComponent = "tDBInput_6";

					}
				} finally {
					if (rs_tDBInput_6 != null) {
						rs_tDBInput_6.close();
					}
					if (stmt_tDBInput_6 != null) {
						stmt_tDBInput_6.close();
					}
					if (conn_tDBInput_6 != null && !conn_tDBInput_6.isClosed()) {

						conn_tDBInput_6.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_6_NB_LINE", nb_line_tDBInput_6);

				ok_Hash.put("tDBInput_6", true);
				end_Hash.put("tDBInput_6", System.currentTimeMillis());

				/**
				 * [tDBInput_6 end ] stop
				 */

				/**
				 * [tAdvancedHash_row6 end ] start
				 */

				currentComponent = "tAdvancedHash_row6";

				tHash_Lookup_row6.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row6");
				}

				ok_Hash.put("tAdvancedHash_row6", true);
				end_Hash.put("tAdvancedHash_row6", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row6 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_6 finally ] start
				 */

				currentComponent = "tDBInput_6";

				/**
				 * [tDBInput_6 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row6 finally ] start
				 */

				currentComponent = "tAdvancedHash_row6";

				/**
				 * [tAdvancedHash_row6 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_6_SUBPROCESS_STATE", 1);
	}

	public static class row7Struct implements routines.system.IPersistableComparableLookupRow<row7Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int date_key;

		public int getDate_key() {
			return this.date_key;
		}

		public java.util.Date full_date;

		public java.util.Date getFull_date() {
			return this.full_date;
		}

		public short jour;

		public short getJour() {
			return this.jour;
		}

		public short mois;

		public short getMois() {
			return this.mois;
		}

		public String nom_mois;

		public String getNom_mois() {
			return this.nom_mois;
		}

		public short trimestre;

		public short getTrimestre() {
			return this.trimestre;
		}

		public short annee;

		public short getAnnee() {
			return this.annee;
		}

		public String jour_semaine;

		public String getJour_semaine() {
			return this.jour_semaine;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + ((this.full_date == null) ? 0 : this.full_date.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row7Struct other = (row7Struct) obj;

			if (this.full_date == null) {
				if (other.full_date != null)
					return false;

			} else if (!this.full_date.equals(other.full_date))

				return false;

			return true;
		}

		public void copyDataTo(row7Struct other) {

			other.date_key = this.date_key;
			other.full_date = this.full_date;
			other.jour = this.jour;
			other.mois = this.mois;
			other.nom_mois = this.nom_mois;
			other.trimestre = this.trimestre;
			other.annee = this.annee;
			other.jour_semaine = this.jour_semaine;

		}

		public void copyKeysDataTo(row7Struct other) {

			other.full_date = this.full_date;

		}

		private java.util.Date readDate(ObjectInputStream dis) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(dis.readLong());
			}
			return dateReturn;
		}

		private java.util.Date readDate(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			java.util.Date dateReturn = null;
			int length = 0;
			length = unmarshaller.readByte();
			if (length == -1) {
				dateReturn = null;
			} else {
				dateReturn = new Date(unmarshaller.readLong());
			}
			return dateReturn;
		}

		private void writeDate(java.util.Date date1, ObjectOutputStream dos) throws IOException {
			if (date1 == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeLong(date1.getTime());
			}
		}

		private void writeDate(java.util.Date date1, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (date1 == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeLong(date1.getTime());
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.full_date = readDate(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.full_date = readDate(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// java.util.Date

				writeDate(this.full_date, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// java.util.Date

				writeDate(this.full_date, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.date_key = dis.readInt();

				this.jour = dis.readShort();

				this.mois = dis.readShort();

				this.nom_mois = readString(dis, ois);

				this.trimestre = dis.readShort();

				this.annee = dis.readShort();

				this.jour_semaine = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.date_key = objectIn.readInt();

				this.jour = objectIn.readShort();

				this.mois = objectIn.readShort();

				this.nom_mois = readString(dis, objectIn);

				this.trimestre = objectIn.readShort();

				this.annee = objectIn.readShort();

				this.jour_semaine = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.date_key);

				dos.writeShort(this.jour);

				dos.writeShort(this.mois);

				writeString(this.nom_mois, dos, oos);

				dos.writeShort(this.trimestre);

				dos.writeShort(this.annee);

				writeString(this.jour_semaine, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.date_key);

				objectOut.writeShort(this.jour);

				objectOut.writeShort(this.mois);

				writeString(this.nom_mois, dos, objectOut);

				objectOut.writeShort(this.trimestre);

				objectOut.writeShort(this.annee);

				writeString(this.jour_semaine, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("date_key=" + String.valueOf(date_key));
			sb.append(",full_date=" + String.valueOf(full_date));
			sb.append(",jour=" + String.valueOf(jour));
			sb.append(",mois=" + String.valueOf(mois));
			sb.append(",nom_mois=" + nom_mois);
			sb.append(",trimestre=" + String.valueOf(trimestre));
			sb.append(",annee=" + String.valueOf(annee));
			sb.append(",jour_semaine=" + jour_semaine);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row7Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.full_date, other.full_date);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_7Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_7_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row7Struct row7 = new row7Struct();

				/**
				 * [tAdvancedHash_row7 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row7", false);
				start_Hash.put("tAdvancedHash_row7", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row7";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row7");
				}

				int tos_count_tAdvancedHash_row7 = 0;

				// connection name:row7
				// source node:tDBInput_7 - inputs:() outputs:(row7,row7) | target
				// node:tAdvancedHash_row7 - inputs:(row7) outputs:()
				// linked node: tMap_2 - inputs:(row5,row6,row7,row5_0,row8) outputs:(out1)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row7 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row7Struct> tHash_Lookup_row7 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row7Struct>getLookup(matchingModeEnum_row7);

				globalMap.put("tHash_Lookup_row7", tHash_Lookup_row7);

				/**
				 * [tAdvancedHash_row7 begin ] stop
				 */

				/**
				 * [tDBInput_7 begin ] start
				 */

				ok_Hash.put("tDBInput_7", false);
				start_Hash.put("tDBInput_7", System.currentTimeMillis());

				currentComponent = "tDBInput_7";

				int tos_count_tDBInput_7 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_7 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_7 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_7 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_7, talendToDBArray_tDBInput_7);
				int nb_line_tDBInput_7 = 0;
				java.sql.Connection conn_tDBInput_7 = null;
				String driverClass_tDBInput_7 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_7 = java.lang.Class.forName(driverClass_tDBInput_7);
				String dbUser_tDBInput_7 = "user_talend";

				final String decryptedPassword_tDBInput_7 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:ik8usrkygLS7JE2x1ALTZrdqa0mFi2W+X8tBLsRiskah7F17LOoh");

				String dbPwd_tDBInput_7 = decryptedPassword_tDBInput_7;

				String port_tDBInput_7 = "";
				String dbname_tDBInput_7 = "SUPERVISION_RESEAU";
				String url_tDBInput_7 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_7)) {
					url_tDBInput_7 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_7)) {
					url_tDBInput_7 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_7 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_7 = "dbo";

				conn_tDBInput_7 = java.sql.DriverManager.getConnection(url_tDBInput_7, dbUser_tDBInput_7,
						dbPwd_tDBInput_7);

				java.sql.Statement stmt_tDBInput_7 = conn_tDBInput_7.createStatement();

				String dbquery_tDBInput_7 = "SELECT dbo.DIM_DATE.date_key,\n		dbo.DIM_DATE.full_date,\n		dbo.DIM_DATE.jour,\n		dbo.DIM_DATE.mois,\n		dbo.DIM_DATE.nom_mo"
						+ "is,\n		dbo.DIM_DATE.trimestre,\n		dbo.DIM_DATE.annee,\n		dbo.DIM_DATE.jour_semaine\nFROM	dbo.DIM_DATE";

				globalMap.put("tDBInput_7_QUERY", dbquery_tDBInput_7);
				java.sql.ResultSet rs_tDBInput_7 = null;

				try {
					rs_tDBInput_7 = stmt_tDBInput_7.executeQuery(dbquery_tDBInput_7);
					java.sql.ResultSetMetaData rsmd_tDBInput_7 = rs_tDBInput_7.getMetaData();
					int colQtyInRs_tDBInput_7 = rsmd_tDBInput_7.getColumnCount();

					String tmpContent_tDBInput_7 = null;

					while (rs_tDBInput_7.next()) {
						nb_line_tDBInput_7++;

						if (colQtyInRs_tDBInput_7 < 1) {
							row7.date_key = 0;
						} else {

							row7.date_key = rs_tDBInput_7.getInt(1);
							if (rs_tDBInput_7.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_7 < 2) {
							row7.full_date = null;
						} else {

							row7.full_date = mssqlGTU_tDBInput_7.getDate(rsmd_tDBInput_7, rs_tDBInput_7, 2);

						}
						if (colQtyInRs_tDBInput_7 < 3) {
							row7.jour = 0;
						} else {

							row7.jour = rs_tDBInput_7.getShort(3);
							if (rs_tDBInput_7.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_7 < 4) {
							row7.mois = 0;
						} else {

							row7.mois = rs_tDBInput_7.getShort(4);
							if (rs_tDBInput_7.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_7 < 5) {
							row7.nom_mois = null;
						} else {

							tmpContent_tDBInput_7 = rs_tDBInput_7.getString(5);
							if (tmpContent_tDBInput_7 != null) {
								if (talendToDBList_tDBInput_7.contains(
										rsmd_tDBInput_7.getColumnTypeName(5).toUpperCase(java.util.Locale.ENGLISH))) {
									row7.nom_mois = FormatterUtils.formatUnwithE(tmpContent_tDBInput_7);
								} else {
									row7.nom_mois = tmpContent_tDBInput_7;
								}
							} else {
								row7.nom_mois = null;
							}
						}
						if (colQtyInRs_tDBInput_7 < 6) {
							row7.trimestre = 0;
						} else {

							row7.trimestre = rs_tDBInput_7.getShort(6);
							if (rs_tDBInput_7.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_7 < 7) {
							row7.annee = 0;
						} else {

							row7.annee = rs_tDBInput_7.getShort(7);
							if (rs_tDBInput_7.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_7 < 8) {
							row7.jour_semaine = null;
						} else {

							tmpContent_tDBInput_7 = rs_tDBInput_7.getString(8);
							if (tmpContent_tDBInput_7 != null) {
								if (talendToDBList_tDBInput_7.contains(
										rsmd_tDBInput_7.getColumnTypeName(8).toUpperCase(java.util.Locale.ENGLISH))) {
									row7.jour_semaine = FormatterUtils.formatUnwithE(tmpContent_tDBInput_7);
								} else {
									row7.jour_semaine = tmpContent_tDBInput_7;
								}
							} else {
								row7.jour_semaine = null;
							}
						}

						/**
						 * [tDBInput_7 begin ] stop
						 */

						/**
						 * [tDBInput_7 main ] start
						 */

						currentComponent = "tDBInput_7";

						tos_count_tDBInput_7++;

						/**
						 * [tDBInput_7 main ] stop
						 */

						/**
						 * [tDBInput_7 process_data_begin ] start
						 */

						currentComponent = "tDBInput_7";

						/**
						 * [tDBInput_7 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row7 main ] start
						 */

						currentComponent = "tAdvancedHash_row7";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row7"

							);
						}

						row7Struct row7_HashRow = new row7Struct();

						row7_HashRow.date_key = row7.date_key;

						row7_HashRow.full_date = row7.full_date;

						row7_HashRow.jour = row7.jour;

						row7_HashRow.mois = row7.mois;

						row7_HashRow.nom_mois = row7.nom_mois;

						row7_HashRow.trimestre = row7.trimestre;

						row7_HashRow.annee = row7.annee;

						row7_HashRow.jour_semaine = row7.jour_semaine;

						tHash_Lookup_row7.put(row7_HashRow);

						tos_count_tAdvancedHash_row7++;

						/**
						 * [tAdvancedHash_row7 main ] stop
						 */

						/**
						 * [tAdvancedHash_row7 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row7";

						/**
						 * [tAdvancedHash_row7 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row7 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row7";

						/**
						 * [tAdvancedHash_row7 process_data_end ] stop
						 */

						/**
						 * [tDBInput_7 process_data_end ] start
						 */

						currentComponent = "tDBInput_7";

						/**
						 * [tDBInput_7 process_data_end ] stop
						 */

						/**
						 * [tDBInput_7 end ] start
						 */

						currentComponent = "tDBInput_7";

					}
				} finally {
					if (rs_tDBInput_7 != null) {
						rs_tDBInput_7.close();
					}
					if (stmt_tDBInput_7 != null) {
						stmt_tDBInput_7.close();
					}
					if (conn_tDBInput_7 != null && !conn_tDBInput_7.isClosed()) {

						conn_tDBInput_7.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_7_NB_LINE", nb_line_tDBInput_7);

				ok_Hash.put("tDBInput_7", true);
				end_Hash.put("tDBInput_7", System.currentTimeMillis());

				/**
				 * [tDBInput_7 end ] stop
				 */

				/**
				 * [tAdvancedHash_row7 end ] start
				 */

				currentComponent = "tAdvancedHash_row7";

				tHash_Lookup_row7.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row7");
				}

				ok_Hash.put("tAdvancedHash_row7", true);
				end_Hash.put("tAdvancedHash_row7", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row7 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_7 finally ] start
				 */

				currentComponent = "tDBInput_7";

				/**
				 * [tDBInput_7 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row7 finally ] start
				 */

				currentComponent = "tAdvancedHash_row7";

				/**
				 * [tAdvancedHash_row7 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_7_SUBPROCESS_STATE", 1);
	}

	public static class row5_0Struct implements routines.system.IPersistableComparableLookupRow<row5_0Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int interface_key;

		public int getInterface_key() {
			return this.interface_key;
		}

		public int interface_index;

		public int getInterface_index() {
			return this.interface_index;
		}

		public String interface_name;

		public String getInterface_name() {
			return this.interface_name;
		}

		public Integer device_key;

		public Integer getDevice_key() {
			return this.device_key;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + (int) this.interface_key;

				result = prime * result + ((this.interface_name == null) ? 0 : this.interface_name.hashCode());

				result = prime * result + ((this.device_key == null) ? 0 : this.device_key.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row5_0Struct other = (row5_0Struct) obj;

			if (this.interface_key != other.interface_key)
				return false;

			if (this.interface_name == null) {
				if (other.interface_name != null)
					return false;

			} else if (!this.interface_name.equals(other.interface_name))

				return false;

			if (this.device_key == null) {
				if (other.device_key != null)
					return false;

			} else if (!this.device_key.equals(other.device_key))

				return false;

			return true;
		}

		public void copyDataTo(row5_0Struct other) {

			other.interface_key = this.interface_key;
			other.interface_index = this.interface_index;
			other.interface_name = this.interface_name;
			other.device_key = this.device_key;

		}

		public void copyKeysDataTo(row5_0Struct other) {

			other.interface_key = this.interface_key;
			other.interface_name = this.interface_name;
			other.device_key = this.device_key;

		}

		private String readString(ObjectInputStream dis) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				dis.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private String readString(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				unmarshaller.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, ObjectOutputStream dos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private void writeString(String str, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private Integer readInteger(ObjectInputStream dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private Integer readInteger(org.jboss.marshalling.Unmarshaller dis) throws IOException {
			Integer intReturn;
			int length = 0;
			length = dis.readByte();
			if (length == -1) {
				intReturn = null;
			} else {
				intReturn = dis.readInt();
			}
			return intReturn;
		}

		private void writeInteger(Integer intNum, ObjectOutputStream dos) throws IOException {
			if (intNum == null) {
				dos.writeByte(-1);
			} else {
				dos.writeByte(0);
				dos.writeInt(intNum);
			}
		}

		private void writeInteger(Integer intNum, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (intNum == null) {
				marshaller.writeByte(-1);
			} else {
				marshaller.writeByte(0);
				marshaller.writeInt(intNum);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.interface_key = dis.readInt();

					this.interface_name = readString(dis);

					this.device_key = readInteger(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.interface_key = dis.readInt();

					this.interface_name = readString(dis);

					this.device_key = readInteger(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// int

				dos.writeInt(this.interface_key);

				// String

				writeString(this.interface_name, dos);

				// Integer

				writeInteger(this.device_key, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// int

				dos.writeInt(this.interface_key);

				// String

				writeString(this.interface_name, dos);

				// Integer

				writeInteger(this.device_key, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.interface_index = dis.readInt();

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.interface_index = objectIn.readInt();

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.interface_index);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.interface_index);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("interface_key=" + String.valueOf(interface_key));
			sb.append(",interface_index=" + String.valueOf(interface_index));
			sb.append(",interface_name=" + interface_name);
			sb.append(",device_key=" + String.valueOf(device_key));
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row5_0Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.interface_key, other.interface_key);
			if (returnValue != 0) {
				return returnValue;
			}

			returnValue = checkNullsAndCompare(this.interface_name, other.interface_name);
			if (returnValue != 0) {
				return returnValue;
			}

			returnValue = checkNullsAndCompare(this.device_key, other.device_key);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_8Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_8_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row5_0Struct row5_0 = new row5_0Struct();

				/**
				 * [tAdvancedHash_row5_0 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row5_0", false);
				start_Hash.put("tAdvancedHash_row5_0", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row5_0";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row5_0");
				}

				int tos_count_tAdvancedHash_row5_0 = 0;

				// connection name:row5_0
				// source node:tDBInput_8 - inputs:(after_tDBInput_5) outputs:(row5_0,row5_0) |
				// target node:tAdvancedHash_row5_0 - inputs:(row5_0) outputs:()
				// linked node: tMap_2 - inputs:(row5,row6,row7,row5_0,row8) outputs:(out1)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row5_0 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row5_0Struct> tHash_Lookup_row5_0 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row5_0Struct>getLookup(matchingModeEnum_row5_0);

				globalMap.put("tHash_Lookup_row5_0", tHash_Lookup_row5_0);

				/**
				 * [tAdvancedHash_row5_0 begin ] stop
				 */

				/**
				 * [tDBInput_8 begin ] start
				 */

				ok_Hash.put("tDBInput_8", false);
				start_Hash.put("tDBInput_8", System.currentTimeMillis());

				currentComponent = "tDBInput_8";

				int tos_count_tDBInput_8 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_8 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_8 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_8 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_8, talendToDBArray_tDBInput_8);
				int nb_line_tDBInput_8 = 0;
				java.sql.Connection conn_tDBInput_8 = null;
				String driverClass_tDBInput_8 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_8 = java.lang.Class.forName(driverClass_tDBInput_8);
				String dbUser_tDBInput_8 = "user_talend";

				final String decryptedPassword_tDBInput_8 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:S19hjF8y1OeaQ+RlTsxE6AgStwtozPJLfYNZXwpnZ97mfWpcK8yA");

				String dbPwd_tDBInput_8 = decryptedPassword_tDBInput_8;

				String port_tDBInput_8 = "";
				String dbname_tDBInput_8 = "SUPERVISION_RESEAU";
				String url_tDBInput_8 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_8)) {
					url_tDBInput_8 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_8)) {
					url_tDBInput_8 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_8 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_8 = "dbo";

				conn_tDBInput_8 = java.sql.DriverManager.getConnection(url_tDBInput_8, dbUser_tDBInput_8,
						dbPwd_tDBInput_8);

				java.sql.Statement stmt_tDBInput_8 = conn_tDBInput_8.createStatement();

				String dbquery_tDBInput_8 = "SELECT dbo.DIM_INTERFACE.interface_key,\n		dbo.DIM_INTERFACE.interface_index,\n		dbo.DIM_INTERFACE.interface_name,\n		dbo."
						+ "DIM_INTERFACE.device_key\nFROM	dbo.DIM_INTERFACE";

				globalMap.put("tDBInput_8_QUERY", dbquery_tDBInput_8);
				java.sql.ResultSet rs_tDBInput_8 = null;

				try {
					rs_tDBInput_8 = stmt_tDBInput_8.executeQuery(dbquery_tDBInput_8);
					java.sql.ResultSetMetaData rsmd_tDBInput_8 = rs_tDBInput_8.getMetaData();
					int colQtyInRs_tDBInput_8 = rsmd_tDBInput_8.getColumnCount();

					String tmpContent_tDBInput_8 = null;

					while (rs_tDBInput_8.next()) {
						nb_line_tDBInput_8++;

						if (colQtyInRs_tDBInput_8 < 1) {
							row5_0.interface_key = 0;
						} else {

							row5_0.interface_key = rs_tDBInput_8.getInt(1);
							if (rs_tDBInput_8.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_8 < 2) {
							row5_0.interface_index = 0;
						} else {

							row5_0.interface_index = rs_tDBInput_8.getInt(2);
							if (rs_tDBInput_8.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_8 < 3) {
							row5_0.interface_name = null;
						} else {

							tmpContent_tDBInput_8 = rs_tDBInput_8.getString(3);
							if (tmpContent_tDBInput_8 != null) {
								if (talendToDBList_tDBInput_8.contains(
										rsmd_tDBInput_8.getColumnTypeName(3).toUpperCase(java.util.Locale.ENGLISH))) {
									row5_0.interface_name = FormatterUtils.formatUnwithE(tmpContent_tDBInput_8);
								} else {
									row5_0.interface_name = tmpContent_tDBInput_8;
								}
							} else {
								row5_0.interface_name = null;
							}
						}
						if (colQtyInRs_tDBInput_8 < 4) {
							row5_0.device_key = null;
						} else {

							row5_0.device_key = rs_tDBInput_8.getInt(4);
							if (rs_tDBInput_8.wasNull()) {
								row5_0.device_key = null;
							}
						}

						/**
						 * [tDBInput_8 begin ] stop
						 */

						/**
						 * [tDBInput_8 main ] start
						 */

						currentComponent = "tDBInput_8";

						tos_count_tDBInput_8++;

						/**
						 * [tDBInput_8 main ] stop
						 */

						/**
						 * [tDBInput_8 process_data_begin ] start
						 */

						currentComponent = "tDBInput_8";

						/**
						 * [tDBInput_8 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row5_0 main ] start
						 */

						currentComponent = "tAdvancedHash_row5_0";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row5_0"

							);
						}

						row5_0Struct row5_0_HashRow = new row5_0Struct();

						row5_0_HashRow.interface_key = row5_0.interface_key;

						row5_0_HashRow.interface_index = row5_0.interface_index;

						row5_0_HashRow.interface_name = row5_0.interface_name;

						row5_0_HashRow.device_key = row5_0.device_key;

						tHash_Lookup_row5_0.put(row5_0_HashRow);

						tos_count_tAdvancedHash_row5_0++;

						/**
						 * [tAdvancedHash_row5_0 main ] stop
						 */

						/**
						 * [tAdvancedHash_row5_0 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row5_0";

						/**
						 * [tAdvancedHash_row5_0 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row5_0 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row5_0";

						/**
						 * [tAdvancedHash_row5_0 process_data_end ] stop
						 */

						/**
						 * [tDBInput_8 process_data_end ] start
						 */

						currentComponent = "tDBInput_8";

						/**
						 * [tDBInput_8 process_data_end ] stop
						 */

						/**
						 * [tDBInput_8 end ] start
						 */

						currentComponent = "tDBInput_8";

					}
				} finally {
					if (rs_tDBInput_8 != null) {
						rs_tDBInput_8.close();
					}
					if (stmt_tDBInput_8 != null) {
						stmt_tDBInput_8.close();
					}
					if (conn_tDBInput_8 != null && !conn_tDBInput_8.isClosed()) {

						conn_tDBInput_8.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_8_NB_LINE", nb_line_tDBInput_8);

				ok_Hash.put("tDBInput_8", true);
				end_Hash.put("tDBInput_8", System.currentTimeMillis());

				/**
				 * [tDBInput_8 end ] stop
				 */

				/**
				 * [tAdvancedHash_row5_0 end ] start
				 */

				currentComponent = "tAdvancedHash_row5_0";

				tHash_Lookup_row5_0.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row5_0");
				}

				ok_Hash.put("tAdvancedHash_row5_0", true);
				end_Hash.put("tAdvancedHash_row5_0", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row5_0 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_8 finally ] start
				 */

				currentComponent = "tDBInput_8";

				/**
				 * [tDBInput_8 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row5_0 finally ] start
				 */

				currentComponent = "tAdvancedHash_row5_0";

				/**
				 * [tAdvancedHash_row5_0 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_8_SUBPROCESS_STATE", 1);
	}

	public static class row8Struct implements routines.system.IPersistableComparableLookupRow<row8Struct> {
		final static byte[] commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		static byte[] commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[0];
		protected static final int DEFAULT_HASHCODE = 1;
		protected static final int PRIME = 31;
		protected int hashCode = DEFAULT_HASHCODE;
		public boolean hashCodeDirty = true;

		public String loopKey;

		public int status_key;

		public int getStatus_key() {
			return this.status_key;
		}

		public String status_code;

		public String getStatus_code() {
			return this.status_code;
		}

		public String status_label;

		public String getStatus_label() {
			return this.status_label;
		}

		public String status_category;

		public String getStatus_category() {
			return this.status_category;
		}

		@Override
		public int hashCode() {
			if (this.hashCodeDirty) {
				final int prime = PRIME;
				int result = DEFAULT_HASHCODE;

				result = prime * result + ((this.status_code == null) ? 0 : this.status_code.hashCode());

				this.hashCode = result;
				this.hashCodeDirty = false;
			}
			return this.hashCode;
		}

		@Override
		public boolean equals(Object obj) {
			if (this == obj)
				return true;
			if (obj == null)
				return false;
			if (getClass() != obj.getClass())
				return false;
			final row8Struct other = (row8Struct) obj;

			if (this.status_code == null) {
				if (other.status_code != null)
					return false;

			} else if (!this.status_code.equals(other.status_code))

				return false;

			return true;
		}

		public void copyDataTo(row8Struct other) {

			other.status_key = this.status_key;
			other.status_code = this.status_code;
			other.status_label = this.status_label;
			other.status_category = this.status_category;

		}

		public void copyKeysDataTo(row8Struct other) {

			other.status_code = this.status_code;

		}

		private String readString(ObjectInputStream dis) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				dis.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private String readString(org.jboss.marshalling.Unmarshaller unmarshaller) throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				if (length > commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length) {
					if (length < 1024 && commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS.length == 0) {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[1024];
					} else {
						commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS = new byte[2 * length];
					}
				}
				unmarshaller.readFully(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length);
				strReturn = new String(commonByteArray_STAGEATTIJARI_FACT_SYSTEM_METRICS, 0, length, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, ObjectOutputStream dos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		private void writeString(String str, org.jboss.marshalling.Marshaller marshaller) throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private String readString(DataInputStream dis, ObjectInputStream ois) throws IOException {
			String strReturn = null;
			int length = 0;
			length = dis.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				dis.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private String readString(DataInputStream dis, org.jboss.marshalling.Unmarshaller unmarshaller)
				throws IOException {
			String strReturn = null;
			int length = 0;
			length = unmarshaller.readInt();
			if (length == -1) {
				strReturn = null;
			} else {
				byte[] byteArray = new byte[length];
				unmarshaller.read(byteArray);
				strReturn = new String(byteArray, utf8Charset);
			}
			return strReturn;
		}

		private void writeString(String str, DataOutputStream dos, org.jboss.marshalling.Marshaller marshaller)
				throws IOException {
			if (str == null) {
				marshaller.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				marshaller.writeInt(byteArray.length);
				marshaller.write(byteArray);
			}
		}

		private void writeString(String str, DataOutputStream dos, ObjectOutputStream oos) throws IOException {
			if (str == null) {
				dos.writeInt(-1);
			} else {
				byte[] byteArray = str.getBytes(utf8Charset);
				dos.writeInt(byteArray.length);
				dos.write(byteArray);
			}
		}

		public void readKeysData(ObjectInputStream dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.status_code = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void readKeysData(org.jboss.marshalling.Unmarshaller dis) {

			synchronized (commonByteArrayLock_STAGEATTIJARI_FACT_SYSTEM_METRICS) {

				try {

					int length = 0;

					this.status_code = readString(dis);

				} catch (IOException e) {
					throw new RuntimeException(e);

				}

			}

		}

		public void writeKeysData(ObjectOutputStream dos) {
			try {

				// String

				writeString(this.status_code, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeKeysData(org.jboss.marshalling.Marshaller dos) {
			try {

				// String

				writeString(this.status_code, dos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		/**
		 * Fill Values data by reading ObjectInputStream.
		 */
		public void readValuesData(DataInputStream dis, ObjectInputStream ois) {
			try {

				int length = 0;

				this.status_key = dis.readInt();

				this.status_label = readString(dis, ois);

				this.status_category = readString(dis, ois);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		public void readValuesData(DataInputStream dis, org.jboss.marshalling.Unmarshaller objectIn) {
			try {
				int length = 0;

				this.status_key = objectIn.readInt();

				this.status_label = readString(dis, objectIn);

				this.status_category = readString(dis, objectIn);

			} catch (IOException e) {
				throw new RuntimeException(e);

			}

		}

		/**
		 * Return a byte array which represents Values data.
		 */
		public void writeValuesData(DataOutputStream dos, ObjectOutputStream oos) {
			try {

				dos.writeInt(this.status_key);

				writeString(this.status_label, dos, oos);

				writeString(this.status_category, dos, oos);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}

		}

		public void writeValuesData(DataOutputStream dos, org.jboss.marshalling.Marshaller objectOut) {
			try {

				objectOut.writeInt(this.status_key);

				writeString(this.status_label, dos, objectOut);

				writeString(this.status_category, dos, objectOut);

			} catch (IOException e) {
				throw new RuntimeException(e);
			}
		}

		public boolean supportMarshaller() {
			return true;
		}

		public String toString() {

			StringBuilder sb = new StringBuilder();
			sb.append(super.toString());
			sb.append("[");
			sb.append("status_key=" + String.valueOf(status_key));
			sb.append(",status_code=" + status_code);
			sb.append(",status_label=" + status_label);
			sb.append(",status_category=" + status_category);
			sb.append("]");

			return sb.toString();
		}

		/**
		 * Compare keys
		 */
		public int compareTo(row8Struct other) {

			int returnValue = -1;

			returnValue = checkNullsAndCompare(this.status_code, other.status_code);
			if (returnValue != 0) {
				return returnValue;
			}

			return returnValue;
		}

		private int checkNullsAndCompare(Object object1, Object object2) {
			int returnValue = 0;
			if (object1 instanceof Comparable && object2 instanceof Comparable) {
				returnValue = ((Comparable) object1).compareTo(object2);
			} else if (object1 != null && object2 != null) {
				returnValue = compareStrings(object1.toString(), object2.toString());
			} else if (object1 == null && object2 != null) {
				returnValue = 1;
			} else if (object1 != null && object2 == null) {
				returnValue = -1;
			} else {
				returnValue = 0;
			}

			return returnValue;
		}

		private int compareStrings(String string1, String string2) {
			return string1.compareTo(string2);
		}

	}

	public void tDBInput_9Process(final java.util.Map<String, Object> globalMap) throws TalendException {
		globalMap.put("tDBInput_9_SUBPROCESS_STATE", 0);

		final boolean execStat = this.execStat;

		String iterateId = "";

		String currentComponent = "";
		java.util.Map<String, Object> resourceMap = new java.util.HashMap<String, Object>();

		try {
			// TDI-39566 avoid throwing an useless Exception
			boolean resumeIt = true;
			if (globalResumeTicket == false && resumeEntryMethodName != null) {
				String currentMethodName = new java.lang.Exception().getStackTrace()[0].getMethodName();
				resumeIt = resumeEntryMethodName.equals(currentMethodName);
			}
			if (resumeIt || globalResumeTicket) { // start the resume
				globalResumeTicket = true;

				row8Struct row8 = new row8Struct();

				/**
				 * [tAdvancedHash_row8 begin ] start
				 */

				ok_Hash.put("tAdvancedHash_row8", false);
				start_Hash.put("tAdvancedHash_row8", System.currentTimeMillis());

				currentComponent = "tAdvancedHash_row8";

				if (execStat) {
					runStat.updateStatOnConnection(resourceMap, iterateId, 0, 0, "row8");
				}

				int tos_count_tAdvancedHash_row8 = 0;

				// connection name:row8
				// source node:tDBInput_9 - inputs:() outputs:(row8,row8) | target
				// node:tAdvancedHash_row8 - inputs:(row8) outputs:()
				// linked node: tMap_2 - inputs:(row5,row6,row7,row5_0,row8) outputs:(out1)

				org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE matchingModeEnum_row8 = org.talend.designer.components.lookup.common.ICommonLookup.MATCHING_MODE.UNIQUE_MATCH;

				org.talend.designer.components.lookup.memory.AdvancedMemoryLookup<row8Struct> tHash_Lookup_row8 = org.talend.designer.components.lookup.memory.AdvancedMemoryLookup
						.<row8Struct>getLookup(matchingModeEnum_row8);

				globalMap.put("tHash_Lookup_row8", tHash_Lookup_row8);

				/**
				 * [tAdvancedHash_row8 begin ] stop
				 */

				/**
				 * [tDBInput_9 begin ] start
				 */

				ok_Hash.put("tDBInput_9", false);
				start_Hash.put("tDBInput_9", System.currentTimeMillis());

				currentComponent = "tDBInput_9";

				int tos_count_tDBInput_9 = 0;

				org.talend.designer.components.util.mssql.MSSqlGenerateTimestampUtil mssqlGTU_tDBInput_9 = org.talend.designer.components.util.mssql.MSSqlUtilFactory
						.getMSSqlGenerateTimestampUtil();

				java.util.List<String> talendToDBList_tDBInput_9 = new java.util.ArrayList();
				String[] talendToDBArray_tDBInput_9 = new String[] { "FLOAT", "NUMERIC", "NUMERIC IDENTITY", "DECIMAL",
						"DECIMAL IDENTITY", "REAL" };
				java.util.Collections.addAll(talendToDBList_tDBInput_9, talendToDBArray_tDBInput_9);
				int nb_line_tDBInput_9 = 0;
				java.sql.Connection conn_tDBInput_9 = null;
				String driverClass_tDBInput_9 = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
				java.lang.Class jdbcclazz_tDBInput_9 = java.lang.Class.forName(driverClass_tDBInput_9);
				String dbUser_tDBInput_9 = "user_talend";

				final String decryptedPassword_tDBInput_9 = routines.system.PasswordEncryptUtil.decryptPassword(
						"enc:routine.encryption.key.v1:5l80bYI8rmvKx9lCMoBfQL52Rl0VKT2lXifBQAOjugCkFxsfaj8f");

				String dbPwd_tDBInput_9 = decryptedPassword_tDBInput_9;

				String port_tDBInput_9 = "";
				String dbname_tDBInput_9 = "SUPERVISION_RESEAU";
				String url_tDBInput_9 = "jdbc:sqlserver://" + "192.168.81.1";
				if (!"".equals(port_tDBInput_9)) {
					url_tDBInput_9 += ":" + "";
				}
				if (!"".equals(dbname_tDBInput_9)) {
					url_tDBInput_9 += ";databaseName=" + "SUPERVISION_RESEAU";
				}
				url_tDBInput_9 += ";appName=" + projectName + ";" + "encrypt=false;trustServerCertificate=true;";
				String dbschema_tDBInput_9 = "dbo";

				conn_tDBInput_9 = java.sql.DriverManager.getConnection(url_tDBInput_9, dbUser_tDBInput_9,
						dbPwd_tDBInput_9);

				java.sql.Statement stmt_tDBInput_9 = conn_tDBInput_9.createStatement();

				String dbquery_tDBInput_9 = "SELECT dbo.DIM_STATUS.status_key,\n		dbo.DIM_STATUS.status_code,\n		dbo.DIM_STATUS.status_label,\n		dbo.DIM_STATUS.status_"
						+ "category\nFROM	dbo.DIM_STATUS";

				globalMap.put("tDBInput_9_QUERY", dbquery_tDBInput_9);
				java.sql.ResultSet rs_tDBInput_9 = null;

				try {
					rs_tDBInput_9 = stmt_tDBInput_9.executeQuery(dbquery_tDBInput_9);
					java.sql.ResultSetMetaData rsmd_tDBInput_9 = rs_tDBInput_9.getMetaData();
					int colQtyInRs_tDBInput_9 = rsmd_tDBInput_9.getColumnCount();

					String tmpContent_tDBInput_9 = null;

					while (rs_tDBInput_9.next()) {
						nb_line_tDBInput_9++;

						if (colQtyInRs_tDBInput_9 < 1) {
							row8.status_key = 0;
						} else {

							row8.status_key = rs_tDBInput_9.getInt(1);
							if (rs_tDBInput_9.wasNull()) {
								throw new RuntimeException("Null value in non-Nullable column");
							}
						}
						if (colQtyInRs_tDBInput_9 < 2) {
							row8.status_code = null;
						} else {

							tmpContent_tDBInput_9 = rs_tDBInput_9.getString(2);
							if (tmpContent_tDBInput_9 != null) {
								if (talendToDBList_tDBInput_9.contains(
										rsmd_tDBInput_9.getColumnTypeName(2).toUpperCase(java.util.Locale.ENGLISH))) {
									row8.status_code = FormatterUtils.formatUnwithE(tmpContent_tDBInput_9);
								} else {
									row8.status_code = tmpContent_tDBInput_9;
								}
							} else {
								row8.status_code = null;
							}
						}
						if (colQtyInRs_tDBInput_9 < 3) {
							row8.status_label = null;
						} else {

							tmpContent_tDBInput_9 = rs_tDBInput_9.getString(3);
							if (tmpContent_tDBInput_9 != null) {
								if (talendToDBList_tDBInput_9.contains(
										rsmd_tDBInput_9.getColumnTypeName(3).toUpperCase(java.util.Locale.ENGLISH))) {
									row8.status_label = FormatterUtils.formatUnwithE(tmpContent_tDBInput_9);
								} else {
									row8.status_label = tmpContent_tDBInput_9;
								}
							} else {
								row8.status_label = null;
							}
						}
						if (colQtyInRs_tDBInput_9 < 4) {
							row8.status_category = null;
						} else {

							tmpContent_tDBInput_9 = rs_tDBInput_9.getString(4);
							if (tmpContent_tDBInput_9 != null) {
								if (talendToDBList_tDBInput_9.contains(
										rsmd_tDBInput_9.getColumnTypeName(4).toUpperCase(java.util.Locale.ENGLISH))) {
									row8.status_category = FormatterUtils.formatUnwithE(tmpContent_tDBInput_9);
								} else {
									row8.status_category = tmpContent_tDBInput_9;
								}
							} else {
								row8.status_category = null;
							}
						}

						/**
						 * [tDBInput_9 begin ] stop
						 */

						/**
						 * [tDBInput_9 main ] start
						 */

						currentComponent = "tDBInput_9";

						tos_count_tDBInput_9++;

						/**
						 * [tDBInput_9 main ] stop
						 */

						/**
						 * [tDBInput_9 process_data_begin ] start
						 */

						currentComponent = "tDBInput_9";

						/**
						 * [tDBInput_9 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row8 main ] start
						 */

						currentComponent = "tAdvancedHash_row8";

						if (execStat) {
							runStat.updateStatOnConnection(iterateId, 1, 1

									, "row8"

							);
						}

						row8Struct row8_HashRow = new row8Struct();

						row8_HashRow.status_key = row8.status_key;

						row8_HashRow.status_code = row8.status_code;

						row8_HashRow.status_label = row8.status_label;

						row8_HashRow.status_category = row8.status_category;

						tHash_Lookup_row8.put(row8_HashRow);

						tos_count_tAdvancedHash_row8++;

						/**
						 * [tAdvancedHash_row8 main ] stop
						 */

						/**
						 * [tAdvancedHash_row8 process_data_begin ] start
						 */

						currentComponent = "tAdvancedHash_row8";

						/**
						 * [tAdvancedHash_row8 process_data_begin ] stop
						 */

						/**
						 * [tAdvancedHash_row8 process_data_end ] start
						 */

						currentComponent = "tAdvancedHash_row8";

						/**
						 * [tAdvancedHash_row8 process_data_end ] stop
						 */

						/**
						 * [tDBInput_9 process_data_end ] start
						 */

						currentComponent = "tDBInput_9";

						/**
						 * [tDBInput_9 process_data_end ] stop
						 */

						/**
						 * [tDBInput_9 end ] start
						 */

						currentComponent = "tDBInput_9";

					}
				} finally {
					if (rs_tDBInput_9 != null) {
						rs_tDBInput_9.close();
					}
					if (stmt_tDBInput_9 != null) {
						stmt_tDBInput_9.close();
					}
					if (conn_tDBInput_9 != null && !conn_tDBInput_9.isClosed()) {

						conn_tDBInput_9.close();

						if ("com.mysql.cj.jdbc.Driver".equals((String) globalMap.get("driverClass_"))
								&& routines.system.BundleUtils.inOSGi()) {
							Class.forName("com.mysql.cj.jdbc.AbandonedConnectionCleanupThread")
									.getMethod("checkedShutdown").invoke(null, (Object[]) null);
						}

					}
				}
				globalMap.put("tDBInput_9_NB_LINE", nb_line_tDBInput_9);

				ok_Hash.put("tDBInput_9", true);
				end_Hash.put("tDBInput_9", System.currentTimeMillis());

				/**
				 * [tDBInput_9 end ] stop
				 */

				/**
				 * [tAdvancedHash_row8 end ] start
				 */

				currentComponent = "tAdvancedHash_row8";

				tHash_Lookup_row8.endPut();

				if (execStat) {
					runStat.updateStat(resourceMap, iterateId, 2, 0, "row8");
				}

				ok_Hash.put("tAdvancedHash_row8", true);
				end_Hash.put("tAdvancedHash_row8", System.currentTimeMillis());

				/**
				 * [tAdvancedHash_row8 end ] stop
				 */

			} // end the resume

		} catch (java.lang.Exception e) {

			TalendException te = new TalendException(e, currentComponent, globalMap);

			throw te;
		} catch (java.lang.Error error) {

			runStat.stopThreadStat();

			throw error;
		} finally {

			try {

				/**
				 * [tDBInput_9 finally ] start
				 */

				currentComponent = "tDBInput_9";

				/**
				 * [tDBInput_9 finally ] stop
				 */

				/**
				 * [tAdvancedHash_row8 finally ] start
				 */

				currentComponent = "tAdvancedHash_row8";

				/**
				 * [tAdvancedHash_row8 finally ] stop
				 */

			} catch (java.lang.Exception e) {
				// ignore
			} catch (java.lang.Error error) {
				// ignore
			}
			resourceMap = null;
		}

		globalMap.put("tDBInput_9_SUBPROCESS_STATE", 1);
	}

	public String resuming_logs_dir_path = null;
	public String resuming_checkpoint_path = null;
	public String parent_part_launcher = null;
	private String resumeEntryMethodName = null;
	private boolean globalResumeTicket = false;

	public boolean watch = false;
	// portStats is null, it means don't execute the statistics
	public Integer portStats = null;
	public int portTraces = 4334;
	public String clientHost;
	public String defaultClientHost = "localhost";
	public String contextStr = "Default";
	public boolean isDefaultContext = true;
	public String pid = "0";
	public String rootPid = null;
	public String fatherPid = null;
	public String fatherNode = null;
	public long startTime = 0;
	public boolean isChildJob = false;
	public String log4jLevel = "";

	private boolean enableLogStash;

	private boolean execStat = true;

	private ThreadLocal<java.util.Map<String, String>> threadLocal = new ThreadLocal<java.util.Map<String, String>>() {
		protected java.util.Map<String, String> initialValue() {
			java.util.Map<String, String> threadRunResultMap = new java.util.HashMap<String, String>();
			threadRunResultMap.put("errorCode", null);
			threadRunResultMap.put("status", "");
			return threadRunResultMap;
		};
	};

	protected PropertiesWithType context_param = new PropertiesWithType();
	public java.util.Map<String, Object> parentContextMap = new java.util.HashMap<String, Object>();

	public String status = "";

	public static void main(String[] args) {
		final FACT_SYSTEM_METRICS FACT_SYSTEM_METRICSClass = new FACT_SYSTEM_METRICS();

		int exitCode = FACT_SYSTEM_METRICSClass.runJobInTOS(args);

		System.exit(exitCode);
	}

	public String[][] runJob(String[] args) {

		int exitCode = runJobInTOS(args);
		String[][] bufferValue = new String[][] { { Integer.toString(exitCode) } };

		return bufferValue;
	}

	public boolean hastBufferOutputComponent() {
		boolean hastBufferOutput = false;

		return hastBufferOutput;
	}

	public int runJobInTOS(String[] args) {
		// reset status
		status = "";

		String lastStr = "";
		for (String arg : args) {
			if (arg.equalsIgnoreCase("--context_param")) {
				lastStr = arg;
			} else if (lastStr.equals("")) {
				evalParam(arg);
			} else {
				evalParam(lastStr + " " + arg);
				lastStr = "";
			}
		}
		enableLogStash = "true".equalsIgnoreCase(System.getProperty("audit.enabled"));

		if (clientHost == null) {
			clientHost = defaultClientHost;
		}

		if (pid == null || "0".equals(pid)) {
			pid = TalendString.getAsciiRandomString(6);
		}

		if (rootPid == null) {
			rootPid = pid;
		}
		if (fatherPid == null) {
			fatherPid = pid;
		} else {
			isChildJob = true;
		}

		if (portStats != null) {
			// portStats = -1; //for testing
			if (portStats < 0 || portStats > 65535) {
				// issue:10869, the portStats is invalid, so this client socket can't open
				System.err.println("The statistics socket port " + portStats + " is invalid.");
				execStat = false;
			}
		} else {
			execStat = false;
		}
		boolean inOSGi = routines.system.BundleUtils.inOSGi();

		if (inOSGi) {
			java.util.Dictionary<String, Object> jobProperties = routines.system.BundleUtils.getJobProperties(jobName);

			if (jobProperties != null && jobProperties.get("context") != null) {
				contextStr = (String) jobProperties.get("context");
			}
		}

		try {
			// call job/subjob with an existing context, like: --context=production. if
			// without this parameter, there will use the default context instead.
			java.io.InputStream inContext = FACT_SYSTEM_METRICS.class.getClassLoader().getResourceAsStream(
					"stageattijari/fact_system_metrics_0_1/contexts/" + contextStr + ".properties");
			if (inContext == null) {
				inContext = FACT_SYSTEM_METRICS.class.getClassLoader()
						.getResourceAsStream("config/contexts/" + contextStr + ".properties");
			}
			if (inContext != null) {
				try {
					// defaultProps is in order to keep the original context value
					if (context != null && context.isEmpty()) {
						defaultProps.load(inContext);
						context = new ContextProperties(defaultProps);
					}
				} finally {
					inContext.close();
				}
			} else if (!isDefaultContext) {
				// print info and job continue to run, for case: context_param is not empty.
				System.err.println("Could not find the context " + contextStr);
			}

			if (!context_param.isEmpty()) {
				context.putAll(context_param);
				// set types for params from parentJobs
				for (Object key : context_param.keySet()) {
					String context_key = key.toString();
					String context_type = context_param.getContextType(context_key);
					context.setContextType(context_key, context_type);

				}
			}
			class ContextProcessing {
				private void processContext_0() {
				}

				public void processAllContext() {
					processContext_0();
				}
			}

			new ContextProcessing().processAllContext();
		} catch (java.io.IOException ie) {
			System.err.println("Could not load context " + contextStr);
			ie.printStackTrace();
		}

		// get context value from parent directly
		if (parentContextMap != null && !parentContextMap.isEmpty()) {
		}

		// Resume: init the resumeUtil
		resumeEntryMethodName = ResumeUtil.getResumeEntryMethodName(resuming_checkpoint_path);
		resumeUtil = new ResumeUtil(resuming_logs_dir_path, isChildJob, rootPid);
		resumeUtil.initCommonInfo(pid, rootPid, fatherPid, projectName, jobName, contextStr, jobVersion);

		List<String> parametersToEncrypt = new java.util.ArrayList<String>();
		// Resume: jobStart
		resumeUtil.addLog("JOB_STARTED", "JOB:" + jobName, parent_part_launcher, Thread.currentThread().getId() + "",
				"", "", "", "", resumeUtil.convertToJsonText(context, parametersToEncrypt));

		if (execStat) {
			try {
				runStat.openSocket(!isChildJob);
				runStat.setAllPID(rootPid, fatherPid, pid, jobName);
				runStat.startThreadStat(clientHost, portStats);
				runStat.updateStatOnJob(RunStat.JOBSTART, fatherNode);
			} catch (java.io.IOException ioException) {
				ioException.printStackTrace();
			}
		}

		java.util.concurrent.ConcurrentHashMap<Object, Object> concurrentHashMap = new java.util.concurrent.ConcurrentHashMap<Object, Object>();
		globalMap.put("concurrentHashMap", concurrentHashMap);

		long startUsedMemory = Runtime.getRuntime().totalMemory() - Runtime.getRuntime().freeMemory();
		long endUsedMemory = 0;
		long end = 0;

		startTime = System.currentTimeMillis();

		this.globalResumeTicket = true;// to run tPreJob

		this.globalResumeTicket = false;// to run others jobs

		try {
			errorCode = null;
			tDBInput_1Process(globalMap);
			if (!"failure".equals(status)) {
				status = "end";
			}
		} catch (TalendException e_tDBInput_1) {
			globalMap.put("tDBInput_1_SUBPROCESS_STATE", -1);

			e_tDBInput_1.printStackTrace();

		}

		this.globalResumeTicket = true;// to run tPostJob

		end = System.currentTimeMillis();

		if (watch) {
			System.out.println((end - startTime) + " milliseconds");
		}

		endUsedMemory = Runtime.getRuntime().totalMemory() - Runtime.getRuntime().freeMemory();
		if (false) {
			System.out.println(
					(endUsedMemory - startUsedMemory) + " bytes memory increase when running : FACT_SYSTEM_METRICS");
		}

		if (execStat) {
			runStat.updateStatOnJob(RunStat.JOBEND, fatherNode);
			runStat.stopThreadStat();
		}
		int returnCode = 0;

		if (errorCode == null) {
			returnCode = status != null && status.equals("failure") ? 1 : 0;
		} else {
			returnCode = errorCode.intValue();
		}
		resumeUtil.addLog("JOB_ENDED", "JOB:" + jobName, parent_part_launcher, Thread.currentThread().getId() + "", "",
				"" + returnCode, "", "", "");

		return returnCode;

	}

	// only for OSGi env
	public void destroy() {

	}

	private java.util.Map<String, Object> getSharedConnections4REST() {
		java.util.Map<String, Object> connections = new java.util.HashMap<String, Object>();

		return connections;
	}

	private void evalParam(String arg) {
		if (arg.startsWith("--resuming_logs_dir_path")) {
			resuming_logs_dir_path = arg.substring(25);
		} else if (arg.startsWith("--resuming_checkpoint_path")) {
			resuming_checkpoint_path = arg.substring(27);
		} else if (arg.startsWith("--parent_part_launcher")) {
			parent_part_launcher = arg.substring(23);
		} else if (arg.startsWith("--watch")) {
			watch = true;
		} else if (arg.startsWith("--stat_port=")) {
			String portStatsStr = arg.substring(12);
			if (portStatsStr != null && !portStatsStr.equals("null")) {
				portStats = Integer.parseInt(portStatsStr);
			}
		} else if (arg.startsWith("--trace_port=")) {
			portTraces = Integer.parseInt(arg.substring(13));
		} else if (arg.startsWith("--client_host=")) {
			clientHost = arg.substring(14);
		} else if (arg.startsWith("--context=")) {
			contextStr = arg.substring(10);
			isDefaultContext = false;
		} else if (arg.startsWith("--father_pid=")) {
			fatherPid = arg.substring(13);
		} else if (arg.startsWith("--root_pid=")) {
			rootPid = arg.substring(11);
		} else if (arg.startsWith("--father_node=")) {
			fatherNode = arg.substring(14);
		} else if (arg.startsWith("--pid=")) {
			pid = arg.substring(6);
		} else if (arg.startsWith("--context_type")) {
			String keyValue = arg.substring(15);
			int index = -1;
			if (keyValue != null && (index = keyValue.indexOf('=')) > -1) {
				if (fatherPid == null) {
					context_param.setContextType(keyValue.substring(0, index),
							replaceEscapeChars(keyValue.substring(index + 1)));
				} else { // the subjob won't escape the especial chars
					context_param.setContextType(keyValue.substring(0, index), keyValue.substring(index + 1));
				}

			}

		} else if (arg.startsWith("--context_param")) {
			String keyValue = arg.substring(16);
			int index = -1;
			if (keyValue != null && (index = keyValue.indexOf('=')) > -1) {
				if (fatherPid == null) {
					context_param.put(keyValue.substring(0, index), replaceEscapeChars(keyValue.substring(index + 1)));
				} else { // the subjob won't escape the especial chars
					context_param.put(keyValue.substring(0, index), keyValue.substring(index + 1));
				}
			}
		} else if (arg.startsWith("--log4jLevel=")) {
			log4jLevel = arg.substring(13);
		} else if (arg.startsWith("--audit.enabled") && arg.contains("=")) {// for trunjob call
			final int equal = arg.indexOf('=');
			final String key = arg.substring("--".length(), equal);
			System.setProperty(key, arg.substring(equal + 1));
		}
	}

	private static final String NULL_VALUE_EXPRESSION_IN_COMMAND_STRING_FOR_CHILD_JOB_ONLY = "<TALEND_NULL>";

	private final String[][] escapeChars = { { "\\\\", "\\" }, { "\\n", "\n" }, { "\\'", "\'" }, { "\\r", "\r" },
			{ "\\f", "\f" }, { "\\b", "\b" }, { "\\t", "\t" } };

	private String replaceEscapeChars(String keyValue) {

		if (keyValue == null || ("").equals(keyValue.trim())) {
			return keyValue;
		}

		StringBuilder result = new StringBuilder();
		int currIndex = 0;
		while (currIndex < keyValue.length()) {
			int index = -1;
			// judege if the left string includes escape chars
			for (String[] strArray : escapeChars) {
				index = keyValue.indexOf(strArray[0], currIndex);
				if (index >= 0) {

					result.append(keyValue.substring(currIndex, index + strArray[0].length()).replace(strArray[0],
							strArray[1]));
					currIndex = index + strArray[0].length();
					break;
				}
			}
			// if the left string doesn't include escape chars, append the left into the
			// result
			if (index < 0) {
				result.append(keyValue.substring(currIndex));
				currIndex = currIndex + keyValue.length();
			}
		}

		return result.toString();
	}

	public Integer getErrorCode() {
		return errorCode;
	}

	public String getStatus() {
		return status;
	}

	ResumeUtil resumeUtil = null;
}
/************************************************************************************************
 * 406211 characters generated by Talend Open Studio for Data Integration on the
 * 10 septembre 2026 à 09:49:51 WAT
 ************************************************************************************************/